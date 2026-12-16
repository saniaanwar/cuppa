# Design Document - Cuppa

- **Authors** Sai Venkatesh Varun Muruganandam Murali Krishnan, Sree Rachnae Shyam
- **Class** [CS5610 Web Development, Fall 2026](https://johnguerra.co/classes/webDevelopment_online_fall_2026/)
- **Website** [cuppa-v2-final-project.onrender.com](https://cuppa-v2-final-project.onrender.com)

## Project Description

Cuppa is a coffee app. It helps home brewers repeat their best cup and find beans worth buying. Most people who brew at home change the beans, grind, ratio and water temperature without writing anything down, so a great cup is hard to make again. Buying new beans is also a guess, because reviews are spread across store pages and forums. Cuppa keeps your own brews and other people's bean reviews in one place.

This is Cuppa 2.0, our final project. It keeps the two features and the Express and MongoDB backend from Project 3, and redesigns the whole interface with a new color palette, typography and layout, with a focus on accessibility, keyboard use and usability.

The app has two sides:

- The **Brew Log** is private. A logged-in user records each brew with its settings and rating, filters their history, sees their best-rated brew at the top, and uses the Recipe Book to find the recipe behind their best cups.
- The **Tasting Board** is public, and is called **Coffee Reviews** in the nav bar. Anyone can search, browse and filter bean reviews and see each coffee's average rating. Logged-in users can post reviews, and edit or delete their own from the review list or from My Reviews.

We built one side each. Rachna built the Brew Log, the login and the shared layout, and Varun built the Tasting Board.

The app has these pages:

- **Home** (/) explains what Cuppa is, links to both features, and shows your best brew when you are logged in.
- **Log in** (/login) and **Register** (/register) let a user sign in, create an account, or try the demo account.
- **My Brews** (/brews) is where a logged-in user sees their stats and best brew, and searches, filters, edits and deletes their brews.
- **Log a Brew** (/brews/new) and **Edit brew** (/brews/:id/edit) hold the brew form.
- **Recipe Book** (/recipes) shows the best recipe for each brewing method and the recipes the user has saved.
- **Coffee Reviews** (/tastings) is where anyone browses reviews, and logged-in users start a new review.
- **Write a review** (/tastings/new) and **Edit review** (/tastings/:id/edit) hold the review form.
- **My Reviews** (/my-reviews) lists the logged-in user's own reviews.

## User Personas

### Persona 1: Maya, Home Brewer

Maya is a grad student who brews coffee at home every morning. She wants to remember what made her best cup so she can make it again.

### Persona 2: Leo, Coffee Buyer

Leo is a coffee fan who buys a new bag of beans every couple of weeks. He wants to read honest reviews before he spends money on a coffee.

## User Stories

### User Story 1: Maya, Account

As Maya, I want to register, log in and log out, so my brews stay private.

Requirements for Acceptance:

- A user registers with a username and password, and is logged in right away
- Passwords are hashed, never stored as plain text
- The login stays active after a page refresh
- A visitor can try the app with a demo account without registering
- My Brews can only be opened when logged in, and a user only ever sees their own brews

### User Story 2: Maya, Brews

As Maya, I want to create, edit and delete brews, so I can keep a record of every cup.

Requirements for Acceptance:

- A brew has a bean or roaster, origin, method, grind size, ratio, brew time, water temperature, rating, date and tasting notes
- Every field except the tasting notes is required
- The method is one of Pour Over, French Press, Espresso, AeroPress, Cold Brew or Other
- The rating is set by choosing 1 to 5 coffee cups, with the mouse or the arrow keys
- The form is split into three sections (Your coffee, Your recipe, Your experience), and errors are listed in a summary at the top
- Saving an edit asks for confirmation, deleting asks for confirmation, and cancelling a form with unsaved changes asks before discarding them

### User Story 3: Maya, Filters and Best Brew

As Maya, I want to filter my brews and see my best-rated one, so I can repeat my best cup.

Requirements for Acceptance:

- Brews can be searched by bean or roaster, and filtered by method, rating, origin and brew date (last 30 days, 90 days or 12 months)
- Brews can be sorted, and shown as a grid of cards or as a list
- A row of stats shows the total brews, average rating, most-used method and number of five-cup brews
- A banner at the top shows the highest-rated brew with its settings, and a button to repeat it
- The banner and stats update right after a brew is saved or deleted

### User Story 4: Leo, Reviews

As Leo, I want to create, edit and delete my own reviews, so I can share what I think of a coffee.

Requirements for Acceptance:

- A review has a coffee name, roaster, origin, roast level, process, rating, tasting notes and a written review
- Coffee name, roaster, origin, rating, 1 to 5 tasting notes and a written review of 20 to 600 characters are required, while roast level and process are optional
- The rating is a whole number from 1 to 5
- Only logged-in users can post a review
- Edit and Delete only show on the user's own reviews, and the server rejects changes to anyone else's
- Deleting a review asks for confirmation
- After a review is posted, the user is taken to Coffee Reviews and the new review is highlighted

### User Story 5: Leo, Search and Filter

As Leo, I want to search reviews and filter them by roaster, origin and rating, so I can find the coffees I care about.

Requirements for Acceptance:

- Anyone can open Coffee Reviews without logging in
- A search box matches words in the coffee name, roaster or tasting notes (partial match, not case sensitive)
- Reviews can be filtered by roaster, origin and roast level, and by a minimum rating
- Reviews can be sorted by newest or highest rated
- The search and filters can be combined, and the list updates as the user types
- The page shows the total number of reviews, and how many match while a search or filter is on
- A featured five-star review shows at the top when no search or filter is on
- Reviews show nine to a page, with page buttons at the bottom

### User Story 6: Leo, Average Rating

As Leo, I want to see each coffee's average rating, so one review does not decide my purchase.

Requirements for Acceptance:

- Each review card shows the average rating and the number of reviews for that coffee
- The average groups reviews by coffee name and roaster together, since the same coffee from two roasters is a different product
- The average updates after a review is posted, edited or deleted

### User Story 7: Maya, Recipe Book

As Maya, I want Cuppa to find the recipe behind my best cups, so I can brew them again without guessing.

Requirements for Acceptance:

- For each brewing method, the Recipe Book shows a sweet spot: the ratio her cups rate highest at, with the grind, time and water from her 4 and 5 cup brews
- A sweet spot or a brew can be saved as a named recipe
- A recipe can be brewed again in one click, which opens the brew form already filled in
- Removing a saved recipe asks for confirmation
- Saved recipes are kept in the browser, and the page says so

### User Story 8: Leo, My Reviews

As Leo, I want to see all of my reviews in one place, so I can update or remove them easily.

Requirements for Acceptance:

- My Reviews can only be opened when logged in, and only shows the user's own reviews
- The page shows how many reviews the user has written
- Each review has Edit and Delete buttons, and deleting asks for confirmation
- After editing a review, the user goes back to the page they came from and the edited review is highlighted

## Visual Design

### Colors

We picked our colors from coffee. Espresso brown (#30221B) is used for the header, text and dark panels like the best brew banner. Cream and oat (#F8F5EF, #F4EDE2) are the page backgrounds, with warm white cards on top. Caramel (#B8743F) is the color of the main action buttons. Cherry red (#8A3324), the accent from the original Cuppa, is used for the italic words in page titles, roaster names and average ratings. Sage green (#45634C) is used for helpful notes such as the demo account box.

Each brewing method has its own color, which shows on the edge of brew and recipe cards, so a Cold Brew card can be told apart from a Pour Over card quickly. Every text color was checked for contrast and meets WCAG AA (4.5:1 or more).

Buttons follow the same rules across the app. Main actions such as Log a Brew, Write a review and Log in use the caramel button. Cancel and other secondary actions use an outlined button. Deleting or discarding uses a red button.

### Typography

Headings use **Playfair Display**, a high-contrast serif that looks like the lettering on a cafe menu. Its italic is used for one accent word in each title, such as "Reviews" and "Book". Body text, labels and buttons use **DM Sans**, a clean sans-serif that stays easy to read at small sizes. The serif and sans-serif pairing makes it clear what is a heading and what is content. Both fonts are self-hosted with Fontsource, so no font loads from a third-party server.

### Layout and Hierarchy

Every page follows the same layout. The page title sits at the top left with a small uppercase label above it and a short introduction under it, and the main action button sits to its right. The most important information comes next, such as the stats and best brew on My Brews or the featured review on Coffee Reviews, followed by filters and the full list. Each section has a faint background pattern: coffee beans on the home page, brewers on the Brew Log pages and cups on the review pages.

### Accessibility

- A Skip to main content link is the first thing the Tab key reaches, and moving to a new page puts focus on its title
- Every button, link and form field can be reached and used with the keyboard, and has a visible focus ring
- The cup ratings are radio buttons, so they work with the arrow keys and are read out by screen readers
- Dialogs keep focus inside them and close with the Escape key
- Form errors show next to each field, and the brew form also lists them in a summary at the top
- We tested every page and dialog with axe, on desktop and mobile sizes, and fixed every issue it found

## Design Mockups

These are screenshots of the finished pages.

### Home page

![Home page](screenshots/v2/Home.png)

This is the home page. The dark header has the Cuppa logo, the navigation links, and Log in and Get Started buttons. The hero has the headline "Brew it. Rate it. Find your next bag." next to a coffee photo with a sample best brew card, and two buttons: Start your brew journal and Explore the tasting board. Further down are cards that link to both features and a short explanation of how Cuppa works. When logged in, the nav adds Recipe Book and My Reviews, and the page shows the user's own best brew.

### Log in and Register pages

![Log in page](screenshots/v2/Login.png)

This is the Log in page. A single card holds the "Welcome back" title, a box with a Continue with demo account button, and the username and password fields, with a Show button to reveal the password. The Log in button and a link to the Register page sit under the fields. The Register page uses the same card, with the password rules listed under the password field.

### My Brews page

![My Brews page](screenshots/v2/MyBrews.png)

This is the My Brews page. The title, a greeting and the Log a Brew and Recipe Book buttons are at the top, followed by a row of four stats. The dark banner shows the best brew with its ratio, grind, brew time and water temperature, and buttons to repeat it or view its details. Next to it is a list of recently brewed coffees. Further down are the search box and filters, a grid or list toggle, and the brews themselves, each with Details, Edit, Delete and Save as a recipe buttons, split into pages.

### Log a Brew page

![Log a Brew page](screenshots/v2/LogBrew.png)

This is the Log a Brew page. The form is split into three numbered sections: Your coffee, Your recipe and Your experience. A list on the left jumps to each section and shows which ones still need input. Each field has a short hint under its label, the brewing method is chosen from six large radio cards, and the rating uses the coffee cups. Cancel and Save Brew buttons are at the bottom. The Edit brew page uses the same form and asks for confirmation before saving.

### Recipe Book page

![Recipe Book page](screenshots/v2/RecipeBook.png)

This is the Recipe Book page. Under the title are two summary cards: the number of saved recipes and the strongest sweet spot. The Your sweet spots section has one card per brewing method, edged in that method's color, with the ratio, grind, time and water that rated highest and a button to brew it again or save it. The user's saved recipes are listed further down.

### Coffee Reviews page

![Coffee Reviews page](screenshots/v2/CoffeeReviews.png)

This is the Coffee Reviews page, the main page of the Tasting Board. The label above the title shows the total number of reviews, and the Write a review button is on the right. A logged-out visitor who clicks it is sent to Log in first. The featured review shows a coffee bag illustration, the rating, the coffee, roaster and origin, the coffee's average rating and the reviewer. Under it are the search box and the roaster, origin, roast, sort and rating filters, then a grid of review cards that stacks into one column on a phone.

### My Reviews page

![My Reviews page](screenshots/v2/MyReviews.png)

This is the My Reviews page. It shows how many reviews the user has written and lists them as cards. Each card is marked Your review and shows the rating, coffee, roaster, origin and the coffee's average rating, with Edit and Delete buttons.
