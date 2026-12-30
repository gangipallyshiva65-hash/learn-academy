# Learn Academy

A working website prototype built from the "Shiva" Figma file, in React and plain CSS.

## Run it

You need Node.js 20.19 or newer.

    npm install
    npm run dev

Then open the address shown in the terminal. `npm run build` makes the finished site in `dist/`.

## Sample accounts

Click an empty username or password box and the sample account fills itself in.

| Role | Username | Password |
| --- | --- | --- |
| Student | Ayaan (also Meera, Kabir, Nikhil, Tara) | learn123 |
| Teacher | mrao (also asen, niyer, rdas, pshah) | learn123 |
| Admin | principal | learn123 |

## Where things are

- `src/pages/` one file for each page
- `src/components/` header and menus, video player, tables, forms, pop-ups
- `src/data.js` the sample lessons, students and teachers
- `src/styles/` colours, type and spacing from Figma; `mobile.css` holds the phone and tablet rules
- `public/videos/` one video for each topic: replace these files with your own recordings, keeping the names

## Before real use

This is a prototype. Accounts and changes are kept in the browser on one device, and passwords are not protected.
Real use needs a server with a database, secure sign-in and video storage.
