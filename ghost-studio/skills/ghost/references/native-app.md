# Native phone apps

Load this when the product is an app for iOS and Android (React Native, Expo, Swift, Kotlin)
and not a web page. The phases stay the same. The tools and the traps are different.

## Before you draw

- Draw the main screens for the smallest phone you support too (375×667), and once with the
  largest text size. The rest follows from the components.
- Draw every form with the keyboard open. It covers the lower half, often with the button in it.
- Dark and light share one set of names with two values. Camera screens stay dark in both.
- The longest language decides the widths, usually German or French. Keep the words of each area
  in one file with all languages, and let a test check that every language has every key and
  every placeholder.
- Ask for a permission when it is needed, once, with the reason on the same screen. Draw the
  screen after a "no".

## A kit page inside the app

Same names in Figma and in code. The first thing to build is a hidden page that shows every part in
every state, in both themes. QA opens it first. A test that fails on a colour outside the token
file keeps it true.

## A stand-in server

Write it on day one: a few hundred lines, no packages, one invented person. It answers whatever the
app asks, and has switches: the next answer fails, never arrives, takes 25 seconds, the limit is
reached, nobody is signed in. Then every state can be looked at, without the production database and
without paid calls.

Then fill it with the user's own data, with their yes: exported read-only, kept outside git. Four
invented cards hid what 359 real ones showed at once: names in Japanese, missing pictures, prices
of four cents, lists that need a search.

## Looking at it

- Build the native part once. After that, bundle only the JavaScript and copy it into the built
  app: a minute instead of ten.
- Give every page an address. A script can then photograph a list of them: four pages on a sheet,
  languages side by side, or the drawing left and the photo right. Compare like that, not from
  memory. Wait two or three seconds for a page to slide in.
- One agent per phone at a time, with a lock file that expires. Each phone writes its own picture
  file, or two agents judge each other's screens.
- A simulator says nothing about the camera, heat, vibration, bad reception and purchases. List
  what is unproven, and write a five-minute test sheet for the user's own phone.

## States that get forgotten

- No connection at the start, and one that breaks in the middle, so the answer never arrives
- The app closed and opened again during a long job
- Signed out, with the last person's data still in memory
- A permission refused, and changed later in the settings of the phone
- Nothing there yet, and five hundred things there
- Bought on another phone, or paid while another purchase was open
- Somebody who has no account yet, on every page that expects one

"We don't know" is a state of its own. A price or a count that could not be loaded is a dash with
the reason, never a zero.

## The old version lives on

People keep the old app for weeks after the new one is out. So the server changes first, and only
by adding: never rename a field, never remove one, never make a new one required. Write down what
the old version sends and reads, with a test for each line. If one fails, change the server, not the
test. Old links and old messages still have to open a page: one table of old and new addresses,
with a test for every page the old version had.

## Traps

- Expo Router draws nothing, and says nothing, when a tab or page is missing in its layout file.
- A clean type check does not mean the app starts. Start it after every change of a package.
- Toasts can sit behind a native modal. Show the message inside the modal.
- NativeWind drops `style={({ pressed }) => ...}` on a `Pressable`. Use a static style.
- `undefined` inside an animated style breaks Reanimated. Leave the key out.
- Icon, splash and notification pictures come from one source file and one script, or they drift.

## Before the store

- The data form in the store says what the code does. Read it against the code, line by line.
- No reward for a review. Apple and Google forbid it.
- The store pictures show the real app, with its real words.
- The text never promises more than the app does. "Precise" needs a comparison behind it.

---

Part of Ghost Studio by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), CC BY 4.0.
Keep this credit in copies and adaptations.
