# Prime Multiservice Website

Modern, high-converting React application built with Next.js 14+, TailwindCSS, and Framer Motion for Prime Multiservice (Italy).

## 🚀 Getting Started

First, install dependencies:

```bash
npm install
# or
yarn install
```

Start the development server:

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 📁 Project Structure

This project follows the Next.js App Router paradigm.

*   `src/app`: Application routes (Pages, Layouts, APIs).
    *   `/servizi`: Services index page and list.
    *   `/servizi/[slug]`: Dynamic template for all 9 services.
    *   `/contatti`: Dedicated contact page.
*   `src/components`: Reusable UI components.
    *   `layout/`: `Navbar`, `Footer`, etc.
    *   `ui/`: Buttons, Cards, Accordions, and the `ContactForm`.
*   `src/data`: Data source files. 
    *   `services.ts`: The central source of truth for all service texts, icons, and CTAs.
*   `src/lib`: Utility functions and library wrappers.
    *   `submitLead.ts`: Handles POSTing the contact form data.

## ✉️ Form & Google Sheets Integration

The website features a globally styled, reusable `<ContactForm />` component.
The submission logic is completely decoupled and lives in `src/lib/submitLead.ts`.

### How to connect it to Google Sheets:

Right now, the form posts JSON data to a placeholder endpoint. To connect it directly to Google Sheets using **Google Apps Script**, follow these steps:

1.  **Create a Google Sheet**: Open a new sheet and name columns (e.g., `date`, `name`, `phone`, `email`, `service`, `message`, `source`, `pageUrl`, `consent`).
2.  **Open Apps Script**: In the Sheet, go to `Extensions > Apps Script`.
3.  **Insert the Script**:
    ```javascript
    function doPost(e) {
      const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      
      try {
        const data = JSON.parse(e.postData.contents);
        
        // Append row
        sheet.appendRow([
          data.timestamp || new Date().toISOString(),
          data.name || '',
          data.phone || '',
          data.email || '',
          data.service || '',
          data.message || '',
          data.source || '',
          data.pageUrl || '',
          data.consent || false
        ]);
        
        return ContentService.createTextOutput(JSON.stringify({ "success": true, "status": "ok" }))
          .setMimeType(ContentService.MimeType.JSON);
          
      } catch (error) {
        return ContentService.createTextOutput(JSON.stringify({ "success": false, "error": error.toString() }))
          .setMimeType(ContentService.MimeType.JSON);
      }
    }
    ```
4.  **Deploy**: Click "Deploy" > "New Deployment". Select type "Web app". Set "Execute as" to "Me" and "Who has access" to "Anyone".
5.  **Copy the URL**: Copy the generated Web App URL.
6.  **Set the Environment Variable**: In your project root, create a `.env.local` file (or set it in your Vercel dashboard) and add:
    ```env
    NEXT_PUBLIC_LEADS_ENDPOINT=https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec
    ```

From now on, the `submitLead.ts` function will seamlessly send all leads from the site directly into your spreadsheet!

## 🎨 Theme & Styling

The project uses TailwindCSS. The custom palette is defined in `tailwind.config.ts`:
*   `primary`: Deep Navy Blue
*   `secondary`: Vibrant Blue (CTA triggers)
*   `brand-bg`: Light Gray (#F0F4F8) 

Animations are powered by `framer-motion` for fluid entrances, scale effects, and hover interactions.
