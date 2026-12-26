import { createHmac, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import { put, del } from "@vercel/blob";

const sql = neon(process.env.DATABASE_URL || "");
const COOKIE = "sitecraft_admin";
const DAY = 60 * 60 * 24;

// Keep external project URLs absolute so browsers never treat them as local routes.
function normalizeExternalUrl(value) {
  const url = String(value || "").trim();
  if (!url) return "";
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url.replace(/^\/+/, "")}`;
}

const resources = {
  projects: {
    table: "projects",
    order: "sort_order",
    columns: [
      "slug",
      "title",
      "category",
      "tagline",
      "description",
      "image",
      "screenshot_desktop",
      "screenshot_mobile",
      "technologies",
      "tags",
      "live_url",
      "github_url",
      "challenge",
      "approach",
      "features",
      "client",
      "featured",
      "show_on_homepage",
      "show_case_study",
      "seo_title",
      "seo_description",
      "published",
      "sort_order",
    ],
    map: (r) => ({
      ...r,
      screenshotDesktop: r.screenshot_desktop,
      screenshotMobile: r.screenshot_mobile,
      liveUrl: normalizeExternalUrl(r.live_url),
      githubUrl: r.github_url,
      showOnHomepage: r.show_on_homepage,
      showCaseStudy: r.show_case_study,
      seoTitle: r.seo_title,
      seoDescription: r.seo_description,
      order: r.sort_order,
      status: r.published ? "Live" : "Draft",
    }),
  },
  services: {
    table: "services",
    order: "sort_order",
    columns: [
      "slug",
      "number",
      "icon",
      "title",
      "description",
      "background_image",
      "card_image",
      "card_focus",
      "cta_label",
      "cta_to",
      "benefits",
      "features",
      "published",
      "sort_order",
    ],
    map: (r) => ({
      ...r,
      backgroundImage: r.background_image,
      cardImage: r.card_image,
      cardFocus: r.card_focus,
      ctaLabel: r.cta_label,
      ctaTo: r.cta_to,
      order: r.sort_order,
    }),
  },
  features: {
    table: "features",
    order: "sort_order",
    columns: [
      "number",
      "eyebrow",
      "title",
      "description",
      "image",
      "image_alt",
      "icon",
      "published",
      "sort_order",
    ],
    map: (r) => ({
      ...r,
      imageAlt: r.image_alt,
      text: r.description,
      order: r.sort_order,
    }),
  },
  clients: {
    table: "clients",
    order: "created_at",
    columns: ["name", "business", "email", "phone", "notes"],
    map: (r) => ({ ...r, whatsapp: r.phone }),
  },
  testimonials: {
    table: "testimonials",
    order: "sort_order",
    columns: ["name", "company", "review", "image", "published", "sort_order"],
    map: (r) => ({ ...r, order: r.sort_order }),
  },
  leads: {
    table: "leads",
    order: "created_at",
    columns: [
      "name",
      "business",
      "email",
      "whatsapp",
      "interest",
      "message",
      "status",
    ],
    map: (r) => ({ ...r }),
  },
  media: {
    table: "media",
    order: "created_at",
    columns: [
      "url",
      "storage_key",
      "alt",
      "mime_type",
      "size_bytes",
      "width",
      "height",
    ],
    map: (r) => ({ ...r, name: r.alt }),
  },
};

function secret() {
  const value = process.env.ADMIN_AUTH_SECRET;
  if (!value || value.length < 32)
    throw new Error(
      "ADMIN_AUTH_SECRET must be set to a random value of at least 32 characters.",
    );
  return value;
}
function sign(value) {
  return createHmac("sha256", secret()).update(value).digest("base64url");
}
function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  return left.length === right.length && timingSafeEqual(left, right);
}
function makeToken(email) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Math.floor(Date.now() / 1000) + DAY }),
  ).toString("base64url");
  return `${payload}.${sign(payload)}`;
}
function validToken(token) {
  if (!token || !token.includes(".")) return null;
  const [payload, signature] = token.split(".");
  const expected = sign(payload);
  const a = Buffer.from(signature || "");
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString());
    return data.exp > Math.floor(Date.now() / 1000) ? data : null;
  } catch {
    return null;
  }
}
function cookieOptions() {
  return `Path=/; HttpOnly; SameSite=Lax; Max-Age=${DAY}${process.env.NODE_ENV === "production" ? "; Secure" : ""}`;
}
function parseCookies(req) {
  return Object.fromEntries(
    (req.headers.cookie || "")
      .split(";")
      .map((v) => v.trim())
      .filter(Boolean)
      .map((v) => {
        const i = v.indexOf("=");
        return [v.slice(0, i), decodeURIComponent(v.slice(i + 1))];
      }),
  );
}
function send(res, status, data, headers = {}) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  for (const [k, v] of Object.entries(headers)) res.setHeader(k, v);
  res.end(JSON.stringify(data));
}
async function body(req) {
  if (req.body && typeof req.body === "object") return req.body;
  const chunks = [];
  for await (const chunk of req) chunks.push(Buffer.from(chunk));
  if (!chunks.length) return {};
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}
function slugify(value) {
  return (
    String(value || "project")
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "project"
  );
}
function projectInput(input) {
  const published = true;
  return {
    slug: slugify(input.slug || input.title),
    title: String(input.title || "").trim(),
    category: input.category || "Business Website",
    tagline: input.tagline || input.description || "",
    description: input.description || "",
    image: input.image || "",
    screenshot_desktop:
      input.screenshot_desktop || input.screenshotDesktop || "",
    screenshot_mobile: input.screenshot_mobile || input.screenshotMobile || "",
    technologies: Array.isArray(input.technologies) ? input.technologies : [],
    tags: Array.isArray(input.tags) ? input.tags : [],
    live_url: normalizeExternalUrl(input.live_url || input.liveUrl),
    github_url: input.github_url || input.githubUrl || "",
    challenge: input.challenge || "",
    approach: input.approach || "",
    features: Array.isArray(input.features) ? input.features : [],
    client: input.client || "",
    featured: !!input.featured,
    show_on_homepage: !!(input.show_on_homepage ?? input.showOnHomepage),
    show_case_study: !!(input.show_case_study ?? input.showCaseStudy),
    seo_title: input.seo_title || input.seoTitle || "",
    seo_description: input.seo_description || input.seoDescription || "",
    published: !!published,
    sort_order: Number(input.sort_order ?? input.order ?? 0),
  };
}
function serviceInput(x) {
  return {
    slug: slugify(x.slug || x.title),
    number: x.number || "01",
    icon: x.icon || "",
    title: x.title || "",
    description: x.description || "",
    background_image: x.background_image || x.backgroundImage || "",
    card_image: x.card_image || x.cardImage || "",
    card_focus: x.card_focus || x.cardFocus || "50% 50%",
    cta_label: x.cta_label || x.ctaLabel || "Explore Service",
    cta_to: x.cta_to || x.ctaTo || "/services",
    benefits: Array.isArray(x.benefits) ? x.benefits : [],
    features: Array.isArray(x.features) ? x.features : [],
    published: x.published !== false,
    sort_order: Number(x.sort_order ?? x.order ?? 0),
  };
}
function featureInput(x) {
  return {
    number: x.number || "01",
    eyebrow: x.eyebrow || "",
    title: x.title || "",
    description: x.description || "",
    image: x.image || "",
    image_alt: x.image_alt || x.imageAlt || "",
    icon: x.icon || "",
    published: x.published !== false,
    sort_order: Number(x.sort_order ?? x.order ?? 0),
  };
}
function clientInput(x) {
  return {
    name: String(x.name || "").trim(),
    business: x.business || "",
    email: x.email || "",
    phone: x.phone || x.whatsapp || "",
    notes: x.notes || "",
  };
}
function testimonialInput(x) {
  return {
    name: String(x.name || "").trim(),
    company: x.company || "",
    review: x.review || "",
    image: x.image || "",
    published: !!x.published,
    sort_order: Number(x.sort_order ?? x.order ?? 0),
  };
}
function leadInput(x) {
  return {
    name: String(x.name || "").trim(),
    business: x.business || "",
    email: x.email || "",
    whatsapp: x.whatsapp || "",
    interest: x.interest || x.need || "",
    message: x.message || "",
    status: ["New", "Contacted", "In Progress", "Won", "Lost"].includes(
      x.status,
    )
      ? x.status
      : "New",
  };
}
function mediaInput(x) {
  return {
    url: x.url,
    storage_key: x.storage_key || null,
    alt: x.alt || "",
    mime_type: x.mime_type || null,
    size_bytes: x.size_bytes || null,
    width: x.width || null,
    height: x.height || null,
  };
}

function inputFor(resource, input) {
  if (resource === "projects") return projectInput(input);
  if (resource === "services") return serviceInput(input);
  if (resource === "features") return featureInput(input);
  if (resource === "clients") return clientInput(input);
  if (resource === "testimonials") return testimonialInput(input);
  if (resource === "leads") return leadInput(input);
  if (resource === "media") return mediaInput(input);
  throw new Error("Unknown resource");
}
async function list(resource, publicOnly = false) {
  const cfg = resources[resource];
  if (!cfg) throw new Error("Unknown resource");
  let rows;
  if (resource === "projects")
    rows = publicOnly
      ? await sql`SELECT * FROM projects WHERE published=true ORDER BY sort_order ASC, id DESC`
      : await sql`SELECT * FROM projects ORDER BY sort_order ASC,id DESC`;
  else if (resource === "services")
    rows = publicOnly
      ? await sql`SELECT * FROM services WHERE published=true ORDER BY sort_order ASC,id ASC`
      : await sql`SELECT * FROM services ORDER BY sort_order ASC,id ASC`;
  else if (resource === "features")
    rows = publicOnly
      ? await sql`SELECT * FROM features WHERE published=true ORDER BY sort_order ASC,id ASC`
      : await sql`SELECT * FROM features ORDER BY sort_order ASC,id ASC`;
  else if (resource === "clients")
    rows = await sql`SELECT * FROM clients ORDER BY created_at DESC`;
  else if (resource === "testimonials")
    rows = publicOnly
      ? await sql`SELECT * FROM testimonials WHERE published=true ORDER BY sort_order ASC,id DESC`
      : await sql`SELECT * FROM testimonials ORDER BY sort_order ASC,id DESC`;
  else if (resource === "leads")
    rows = await sql`SELECT * FROM leads ORDER BY created_at DESC`;
  else if (resource === "media")
    rows = await sql`SELECT * FROM media ORDER BY created_at DESC`;
  return rows.map(cfg.map);
}
async function create(resource, input) {
  const cfg = resources[resource];
  if (!cfg) throw new Error("Unknown resource");
  const data = inputFor(resource, input);
  const keys = cfg.columns.filter((k) => data[k] !== undefined);
  const values = keys.map((k) => data[k]);
  const placeholders = keys.map((_, i) => `$${i + 1}`).join(",");
  const query = `INSERT INTO ${cfg.table} (${keys.join(",")}) VALUES (${placeholders}) RETURNING *`;
  const result = await sql.query(query, values);
  return cfg.map(result[0]);
}
async function update(resource, id, input) {
  const cfg = resources[resource];
  if (!cfg) throw new Error("Unknown resource");
  const data = inputFor(resource, input);
  const keys = cfg.columns.filter((k) => data[k] !== undefined);
  if (!keys.length) throw new Error("No editable fields provided");
  const values = keys.map((k) => data[k]);
  const sets = keys.map((k, i) => `${k}=$${i + 1}`);
  if (resource !== "media") sets.push("updated_at=now()");
  values.push(id);
  const result = await sql.query(
    `UPDATE ${cfg.table} SET ${sets.join(",")} WHERE id=$${values.length} RETURNING *`,
    values,
  );
  if (!result.length) return null;
  return cfg.map(result[0]);
}
async function remove(resource, id) {
  const cfg = resources[resource];
  if (!cfg) throw new Error("Unknown resource");
  if (resource === "media") {
    const rows = await sql`SELECT storage_key FROM media WHERE id=${id}`;
    if (rows[0]?.storage_key && process.env.BLOB_READ_WRITE_TOKEN) {
      try {
        await del(rows[0].storage_key, {
          token: process.env.BLOB_READ_WRITE_TOKEN,
        });
      } catch {}
    }
  }
  const rows = await sql.query(
    `DELETE FROM ${cfg.table} WHERE id=$1 RETURNING id`,
    [id],
  );
  return rows.length > 0;
}
async function getSettings() {
  const rows = await sql`SELECT key,value FROM site_settings`;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}
async function saveSettings(values) {
  if (!values || typeof values !== "object" || Array.isArray(values))
    throw new Error("Invalid settings");
  const allowed = new Set([
    "hero",
    "about",
    "cta",
    "footer",
    "general",
    "seo",
    "social",
    "contact",
    "services",
  ]);
  const saved = {};
  for (const [key, value] of Object.entries(values)) {
    if (!allowed.has(key)) continue;
    const rows =
      await sql`INSERT INTO site_settings (key,value,updated_at) VALUES (${key},${JSON.stringify(value)}::jsonb,now()) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value,updated_at=now() RETURNING key,value`;
    saved[rows[0].key] = rows[0].value;
  }
  return saved;
}
function mapService(r) {
  return {
    ...r,
    id: String(r.slug || r.id),
    background: r.backgroundImage || r.background_image || "",
    card: r.cardImage || r.card_image || "",
    cardFocus: r.cardFocus || r.card_focus || "50% 50%",
    ctaLabel: r.ctaLabel || r.cta_label || "Explore Service",
    ctaTo: r.ctaTo || r.cta_to || "/services",
  };
}
function mapProject(r) {
  return {
    ...r,
    id: r.id,
    slug: r.slug,
    tagline: r.tagline || r.description || "",
    screenshots: {
      desktop: r.screenshotDesktop || "",
      mobile: r.screenshotMobile || "",
    },
    liveUrl: normalizeExternalUrl(r.liveUrl || r.live_url),
    githubUrl: r.githubUrl || "",
    showCaseStudy: !!r.showCaseStudy,
    showOnHomepage: !!r.showOnHomepage,
  };
}
export default async function handler(req, res) {
  try {
    const requestedPath =
      typeof req.query?.path === "string"
        ? req.query.path
        : (req.url || "").split("?")[0].replace(/^\/api\/?/, "");

    const path = requestedPath.split("/").filter(Boolean).join("/");
    const method = req.method || "GET";
    if (path === "auth/login" && method === "POST") {
      const b = await body(req);
      const email = String(b.email || "")
        .trim()
        .toLowerCase();
      const expectedEmail = String(process.env.ADMIN_EMAIL || "")
        .trim()
        .toLowerCase();
      const password = String(b.password || "");
      const expectedPassword = String(process.env.ADMIN_PASSWORD || "");
      console.log("LOGIN DIAGNOSTICS:", {
  receivedEmail: !!email,
  receivedPassword: !!password,
  envEmailExists: !!expectedEmail,
  envPasswordExists: !!expectedPassword,
  emailMatches: email === expectedEmail,
  passwordMatches: safeEqual(password, expectedPassword),
  receivedPasswordLength: password.length,
  envPasswordLength: expectedPassword.length,
});
      if (
        !expectedEmail ||
        !expectedPassword ||
        email !== expectedEmail ||
        !password ||
        !safeEqual(password, expectedPassword)
      )
        return send(res, 401, { error: "Incorrect email or password." });
      const token = makeToken(email);
      return send(
        res,
        200,
        { ok: true, user: { email, name: email.split("@")[0], role: "admin" } },
        {
          "Set-Cookie": `${COOKIE}=${encodeURIComponent(token)}; ${cookieOptions()}`,
        },
      );
    }
    if (path === "auth/logout" && method === "POST")
      return send(
        res,
        200,
        { ok: true },
        {
          "Set-Cookie": `${COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${process.env.NODE_ENV === "production" ? "; Secure" : ""}`,
        },
      );
    if (path === "auth/session" && method === "GET") {
      const user = validToken(parseCookies(req)[COOKIE]);
      return send(
        res,
        user ? 200 : 401,
        user
          ? {
              user: {
                email: user.email,
                name: user.email.split("@")[0],
                role: "admin",
              },
            }
          : { error: "Not signed in" },
      );
    }
    if (path === "leads" && method === "POST") {
      const b = await body(req);
      if (!b.name || !b.email || !b.message)
        return send(res, 400, {
          error: "Name, email and message are required.",
        });
      const item = await create("leads", b);
      return send(res, 201, { item });
    }
    if (path.startsWith("public/")) {
      const key = path.slice(7);
      if (method !== "GET")
        return send(res, 405, { error: "Method not allowed" });
      if (key === "content")
        return send(res, 200, { content: await getSettings() });
      if (key === "settings") {
        const all = await getSettings();
        return send(res, 200, {
          settings: {
            general: all.general || {},
            seo: all.seo || {},
            social: all.social || {},
            contact: all.contact || {},
          },
        });
      }
      if (["projects", "services", "features", "testimonials"].includes(key)) {
        const rows = await list(key, true);
        return send(res, 200, {
          items:
            key === "projects"
              ? rows.map(mapProject)
              : key === "services"
                ? rows.map(mapService)
                : rows,
        });
      }
      return send(res, 404, { error: "Not found" });
    }
    const cookies = parseCookies(req);
    const user = validToken(cookies[COOKIE]);
    if (!user) return send(res, 401, { error: "Authentication required" });
    if (path === "settings" && method === "GET")
      return send(res, 200, { settings: await getSettings() });
    if (path === "settings" && method === "PUT")
      return send(res, 200, { settings: await saveSettings(await body(req)) });
    if (path === "media/upload" && method === "POST") {
      if (!process.env.BLOB_READ_WRITE_TOKEN)
        return send(res, 503, {
          error:
            "Image storage is not configured. Add BLOB_READ_WRITE_TOKEN in Vercel.",
        });
      const b = await body(req);
      if (!b.name || !b.contentType || !b.data)
        return send(res, 400, { error: "Image data is required." });
      const buffer = Buffer.from(
        String(b.data).replace(/^data:[^,]+,/, ""),
        "base64",
      );
      if (!buffer.length || buffer.length > 3 * 1024 * 1024)
        return send(res, 400, { error: "Images must be smaller than 3 MB." });
      if (!String(b.contentType).startsWith("image/"))
        return send(res, 400, { error: "Only image files are allowed." });
      const blob = await put(
        `sitecraft/${Date.now()}-${String(b.name).replace(/[^a-zA-Z0-9._-]/g, "-")}`,
        buffer,
        {
          access: "public",
          contentType: b.contentType,
          token: process.env.BLOB_READ_WRITE_TOKEN,
        },
      );
      const item = await create("media", {
        url: blob.url,
        storage_key: blob.pathname,
        alt: b.name,
        mime_type: b.contentType,
        size_bytes: buffer.length,
      });
      return send(res, 201, { item });
    }
    const match = path.match(
      /^admin\/(projects|services|features|clients|testimonials|leads|media)(?:\/([^/]+))?$/,
    );
    if (match) {
      const resource = match[1],
        id = match[2];
      if (method === "GET" && !id)
        return send(res, 200, { items: await list(resource) });
      if (method === "POST" && !id)
        return send(res, 201, {
          item: await create(resource, await body(req)),
        });
      if (method === "PATCH" && id) {
        const item = await update(resource, id, await body(req));
        return item
          ? send(res, 200, { item })
          : send(res, 404, { error: "Item not found" });
      }
      if (method === "DELETE" && id)
        return send(res, 200, { ok: await remove(resource, id) });
    }
    return send(res, 404, { error: "Not found" });
  } catch (error) {
    console.error("SiteCraft API error:", error?.message || "Unknown error");
    return send(res, 500, {
      error:
        process.env.NODE_ENV === "production"
          ? "The request could not be completed. Check server configuration."
          : error.message,
    });
  }
}
