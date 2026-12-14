# BellaBoo Bespoke: going live on Netlify

This folder is your complete website. It includes:

- **The website:** `index.html`, the logo images, and `posts.json` (the list of journal posts).
- **Your content manager:** the `admin/` folder. You visit `yoursite.com/admin/` to write blog posts.
- **Your site photos list:** `content/photos.json`, which you edit through **Site Photos** in the content manager.
- **Your journal posts:** the `content/posts/` folder holds one file per article. Three starter articles are included. Edit or delete them any time.
- **Settings:** `netlify.toml`, `package.json` and `build-posts.js` tell Netlify how to put the site together. You won't need to touch them.

The content manager saves posts into your site's files, so the site needs to live on GitHub (free) and be published by Netlify (free tier). The setup takes about 20 minutes, once.

---

## Step 1: Put the files on GitHub

1. Create a free account at github.com.
2. Click **New repository**, name it `bellaboo-bespoke`, keep it **Private**, and click **Create repository**.
3. On the next screen, click **uploading an existing file**.
4. Unzip this package. Open the `bellaboo-bespoke` folder and drag **everything inside it** onto the GitHub page. Drag the contents, not the folder itself.
5. Click **Commit changes**.

## Step 2: Publish it with Netlify

1. Go to netlify.com and sign up **with your GitHub account**.
2. Choose **Add new site → Import an existing project → GitHub**, then pick `bellaboo-bespoke`.
3. Leave the build settings as they are. They're read from `netlify.toml`.
4. Click **Deploy**. After a minute your site is live at an address like `something.netlify.app`.

## Step 3: Turn on your blog login

In your Netlify site dashboard:

1. Open **Identity** (under Project/Site configuration) and click **Enable Identity**.
2. Under **Registration**, choose **Invite only**, so nobody else can sign up.
3. Under **Services → Git Gateway**, click **Enable Git Gateway**.
4. Back on the **Identity** tab, click **Invite users** and enter your own email.
5. Open the invite email, click the link and set a password. You'll land in the content manager.

From now on, go to **yoursite.com/admin/** and log in.

> Note: Netlify has marked the Git Gateway service as no longer recommended for new setups, though it still works. If it ever stops working, edit `admin/config.yml` to use the GitHub login option written inside it, and log into /admin with your GitHub account instead.

## Step 4: Write a blog post

1. Go to **yoursite.com/admin/** → **Journal Posts** → **New Journal Post**.
2. Fill in the title, category (Events, Made or Studio), date, an optional cover photo, a short summary, and the article itself. The editor has buttons for headings, bold, links and images.
3. Click **Publish → Publish now**.
4. About a minute later the post appears on your site. The newest three show on the home page, and every post appears on the Journal page.

To keep a post hidden while you work on it, turn on **Hide from site (draft)** and publish. Turn it off when you're ready.

### Blog posts written in Canva (styled to match your site) — recommended

This way your post looks like part of your website, in BellaBoo fonts and colours, not like a Canva frame.

1. In Canva, select the text of your post (click into a text box, then **Cmd+A** / **Ctrl+A**), copy it, and paste it into **Article text**.
2. Tidy the formatting with the editor toolbar:
   - **Heading 2** for section titles
   - **Heading 3** for small pink labels
   - **Quote** for a large centred pull quote
   - bullet or numbered lists, and links
3. Add photos with the **+** (image) button. Put two photos one right after the other and they show side by side.
4. Download any special graphic from Canva as a PNG or JPG and upload it as an image, or as the **Cover image**.

Pasted text may lose some of Canva's styling, which is expected, because the site applies its own look. Expect a minute or two of tidying the headings.

### Blog posts designed in Canva (keeping the Canva design exactly)

Every post still needs a **Title**, **Category**, **Publish date** and **Short summary**, which are shown on the journal cards. Then add your Canva design in one of two ways:

**Option A: embed it (updates automatically)**
1. In Canva, open your design and click **Share → More → Embed**.
2. Copy the embed code, or the smart embed link.
3. Paste it into **Canva design: link or embed code**.
4. Leave **Canva design shape** on *Auto* if you pasted the embed code. If you pasted a link, pick the shape that matches your design.

Any later edits you make in Canva show on the site by themselves. The design loads from Canva, so it's a little slower and needs Canva's embed sharing turned on.

**Option B: upload the pages as images (fastest, sharpest)**
1. In Canva, click **Share → Download**, choose **PNG** and select all pages.
2. In the post, under **Canva pages as images**, click **Add Page** and upload each page in order.

If you change the design in Canva later, download it again and replace the images.

**Tips**
- If you leave **Cover image** empty, the first Canva page is used on the journal card. For the neatest cards, upload a landscape cover image.
- Add a few sentences in **Article text**. Google can't read words inside a design, so this helps people find your post.

## Step 5: Add your own photos

1. Go to **yoursite.com/admin/** → **Site Photos** → **Website photos**.
2. Each picture spot on the site is listed by page and position (for example *Home · Hero* or *Events page · Feature photo*). Click **Choose an image**, upload your photo, and repeat for any others.
3. Click **Publish → Publish now**. Your photos appear about a minute later.

Your photos are already in most spots. Two spots, **Home · Hero** and **Home · Meet BellaBoo Bespoke**, show a "Your photo here" placeholder until you upload one. Do those first. Each photo is cropped to fit its frame automatically, so give it a little breathing room around the subject. The label tells you whether a spot is tall (portrait) or wide (landscape). Photos about 1600px on the long side, saved as JPG, keep the site fast.

Blog post photos are added inside each post with the **Cover image** field.

## Step 6: Receive contact form enquiries

1. In Netlify, open **Forms** and click **Enable form detection**, then redeploy once (**Deploys → Trigger deploy**).
2. Under **Forms → Form notifications**, add an **Email notification** to your inbox.

Enquiries will also be listed under **Forms** in Netlify.

## Step 7: Use your own domain

In Netlify, open **Domain management → Add a domain** and follow the steps. You can buy a domain there, or connect one you already own. HTTPS is set up automatically.

## Step 8: Add your Silver South Script font

Put your webfont file in the `fonts` folder, named `SilverSouthScript.woff2` (or `.woff` / `.otf`), and upload it to GitHub in that folder. Check that your font licence allows website use.

---

### Still to replace before launch

- **Photos:** upload your hero and "Meet BellaBoo" photos in **Site Photos** (Step 5). The galleries on the Events, Made and Studio pages are built into the page code. Ask Claude (or a web designer) to change those.
- **Social links:** Instagram, Pinterest and Etsy are plain text in the footer and on the Contact page. They need your real links.
- **Policies:** add Privacy Policy and Terms pages.
- **Text:** review the starter copy (FAQs, booking timelines, returns) so it matches how you work.
