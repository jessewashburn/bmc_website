# Baltimore Metal Crafters Website - User Guide

## What This Website Is

This is a modern professional website for Baltimore Metal Crafters, similar to WordPress but built with newer technology that loads faster and looks better on mobile devices. The website showcases your metal restoration work and helps customers contact you.

## Quick Start - What You Need to Know

Think of this like editing WordPress, but instead of a dashboard, you edit text files directly. Each page section is in its own file, making it easy to find and change specific content.

### Before You Start
- The website files are stored on your computer in this folder
- To see changes, you need to "build" the website (like saving a Word document)
- Changes won't appear on the internet until you "publish" them

### How to Make Changes
1. Find the right file (see guide below)
2. Edit the text/images (like editing a Word document)
3. Save the file
4. Build the website (run commands listed below)
5. Publish to internet (upload to your web host)

---

## Styling & Design System

New Organized Structure: All visual styles have been moved to organized CSS files for easier maintenance.

Key Things to Know:
- Brand Colors: Burgundy (#4d1320), Gold (#D4AF37) - defined in `src/styles/variables.css`
- Fonts: Playfair Display for headings, EB Garamond for subheadings
- Component Styles: Each page section has its own style file in `src/styles/components/`

If You Need to Change Colors or Fonts:
- Edit `src/styles/variables.css` to change colors across the whole site
- Individual component styling is in `src/styles/components/[ComponentName].module.css`
- See `STYLES_ARCHITECTURE.md` for complete technical details

---

## Common Updates You'll Want to Make

### Changing Text Content

**Company Information & About Section**
- File: `src/components/sections/AboutUs.tsx`
- What to change: Company description, history, values
- Look for: Text between quotes like `"Hello! We are Baltimore Metal Crafters"`

**Services List**
- File: `src/components/sections/OurServices.tsx`
- What to change: Services offered, items you restore
- Look for: Lists that start with `'Polishing'`, `'Fireplace Equipment'`

**Contact Information**
- File: `src/components/sections/ContactUs.tsx`
- What to change: Address, phone number, email
- Look for: `"2818 Loch Raven Road"`, `"(410) 235-5706"`

**Phone Number in Header**
- File: `src/components/layout/Header.tsx`
- What to change: Phone number that appears in top navigation
- Look for: `"(410) 235-5706"` and `"tel:+14102355706"`

### Updating Images

**Main Background Image (Hero Section)**
- File: `src/components/sections/Home.tsx`
- Current image: `"/images/BMCBackground.jpg"`
- To change: Replace the file `public/images/BMCBackground.jpg` with your new image
- Keep same name or update the path in the file

**Gallery Images (Your Work Showcase)**
- Files: All images in `public/images/gallery/` folder
- File to edit: `src/components/sections/OurWork.tsx`
- What to change: 
  - Replace image files in the gallery folder
  - Update the gallery list starting around line 30
  - Each item has: `title`, `description`, and `image` path

**Example Gallery Item:**
```
{
  id: 1,
  title: 'Church Cross Restoration',
  description: 'Beautiful church cross restored to its original glory.',
  image: '/images/gallery/cross.jpg'
}
```

### Updating Links

**Social Media Links**
- File: `src/components/layout/Header.tsx`
- Facebook: Look for `"https://www.facebook.com/profile.php?id=61576202851390"`
- Instagram: Look for `"https://www.instagram.com/baltimoremetalcrafters/"`

**Contact Form Email**
- File: `src/components/sections/ContactUs.tsx`
- Look for: Email addresses and contact methods

### Page Titles and SEO

**Website Title & Description (What shows in Google)**
- File: `src/app/layout.tsx`
- Look for: 
  - `title: 'Baltimore Metal Crafters | Waverly, MD | 410-235-5706'`
  - `description: 'Metal Crafting Shop Located in Waverly, MD...'`
  - `keywords:` list for Google search

---

## File Structure (Where Everything Is)

```
Your Website Files
├── public/images/          ← Your photos go here
│   ├── BMCBackground.jpg   ← Main background image
│   └── gallery/           ← Gallery photos folder
├── src/components/
│   ├── layout/
│   │   ├── Header.tsx      ← Top navigation bar
│   │   └── Footer.tsx      ← Bottom of page
│   └── sections/
│       ├── Home.tsx        ← Main image at top
│       ├── AboutUs.tsx     ← "About Us" section
│       ├── OurWork.tsx     ← Photo gallery of your work
│       ├── OurServices.tsx ← Services you offer
│       └── ContactUs.tsx   ← Contact information
└── src/app/
    ├── layout.tsx          ← Website title, Google info
    └── page.tsx           ← Main page structure
```

---

## Making Changes - Step by Step

### Step 1: Edit Your Files
1. Open the file you want to change (use Notepad, VS Code, or any text editor)
2. Find the text you want to change (use Ctrl+F to search)
3. Change the text, keeping the quotes around it
4. Save the file

### Step 2: Test Your Changes
Open terminal/command prompt in your website folder and run:
```bash
npm run dev
```
This starts a preview. Open `http://localhost:3000` in your browser to see changes.

### Step 3: Build for Publishing
When you're happy with changes:
```bash
npm run build
```
This creates the final website files ready for your web host.

---

## Common Text Changes Examples

### Changing Your Phone Number
**In Header.tsx, change:**
```
"(410) 235-5706"          ← Display number
"tel:+14102355706"        ← Clickable link (no spaces/dashes)
```

### Adding a New Service
**In OurServices.tsx, add to the list:**
```
const services = [
  'Polishing',
  'Lacquering', 
  'Plating',
  'Your New Service Here'    ← Add your service
]
```

### Changing Company Description
**In AboutUs.tsx, find and change:**
```
"Hello! We are Baltimore Metal Crafters"
```

### Adding New Gallery Photo
1. **Add photo:** Put new image in `public/images/gallery/` folder
2. **Edit OurWork.tsx:** Add new item to the list:
```
{
  id: 13,                                    ← Next number
  title: 'Your New Project Name',
  description: 'Description of the work.',
  image: '/images/gallery/your-photo.jpg'   ← Your filename
}
```

---

## Important Rules

### Always Do This
- Keep quotes around text: `"like this"`
- Keep commas after list items: `'Service Name',`
- Save files after editing
- Test changes with `npm run dev` before publishing

### Never Do This
- Don't remove quotes or commas
- Don't change code structure (the parts with `<` and `>`)
- Don't delete files you didn't create
- Don't change file names unless updating references

---

## Getting Help

**Common Issues:**

**"Website won't start"**
- Check you saved all files
- Run `npm install` first
- Make sure you didn't break quotes or commas

**"Images don't show"**
- Check image file names match exactly (case sensitive)
- Make sure images are in the right folder
- Verify image paths start with `/images/`

**"Changes don't appear"**
- Refresh your browser (Ctrl+F5)
- Check you saved the file
- Restart the preview with `npm run dev`

---

## Technical Details (For Reference)

- **Built with:** Next.js (modern React framework)
- **Styling:** Tailwind CSS (like advanced CSS)
- **Animations:** Framer Motion (smooth transitions)
- **Hosting:** Can be uploaded to any web host that supports static sites

### Publishing to Internet
After running `npm run build`, upload the contents of the `out` folder (if generated) or the entire project to your web hosting service. Contact your web host for specific upload instructions.
