# M³ Luxury Restaurant Website — Selected Feature Upgrade

## Technology
HTML5, CSS3, Vanilla JavaScript and LocalStorage only. No backend or database.

## Run
1. Extract the ZIP.
2. Open the `Project` folder in VS Code.
3. Open `index.html` using VS Code Live Server.

## Added features
1. Food details popup — click a menu photo or item name to see its description, dietary label and price.
2. Table booking — enter reservation details and choose a date and time.
3. Printable invoice — after placing an order, select “Print / Save Invoice as PDF” and choose “Save as PDF” in the browser print dialog.
4. Customer profile — save name, phone and email; see order history associated with the saved customer name.
5. Loyalty rewards — earn 1 point per ₹100 of demo order subtotal. Redeem 100 points for a ₹50 reward coupon (`M3REWARD50`).
6. Offers and combo meals — three signature bundles can be added to the cart at the displayed bundle price.

## Existing functionality retained
Menu categories, individual menu images and prices, search, filters, favourites, recently added items, cart, delivery checkout, date/time reservation validation, order tracking, feedback and theme selection.

## Important limitations
All customer profiles, orders, bookings and points are stored in the current browser's LocalStorage. Data is not shared across devices or users. Table availability is a local demo check, not a live restaurant booking system. The invoice uses the browser's print dialog; select “Save as PDF”. Payment is not processed online. Image URLs require internet access and may be blocked by their hosts.
