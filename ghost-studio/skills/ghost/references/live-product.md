# Redesigning a product that is live

Load this when the product already has users, or when more than four agents build at the same time.

## Evidence before drawing

Ask for the numbers first, read-only: analytics, database, payments, reviews, support mail. Write
down where people leave, how long they need to the first useful result, and what the payers did
before they paid. Every new screen names the number it should move. Also say what a redesign can't
do: it does not bring new people, and it does not prove that the product is right.

## Concepts that compete

When the direction is open, let three agents draw one concept each. They are free, and they don't
see each other's work. Three to five screens per concept, not a full design. Put all of them side
by side on a small website, each with its own pitch: what changed and why. The user is the jury.
Only the winner gets the full design.

## One plan, many benches

A bench is one agent with its own branch and its own files.

- One document says who owns which files, the shared names, and when a screen is done. Write the
  contract between screens first: the address, what goes in, what comes back. Then everybody can
  build against a stand-in.
- One branch brings it all together, and only the lead touches it. Several small deliveries a day
  beat one big one at the end.
- Every merge runs types, lint, the related tests and the contract with the old version. The whole
  suite runs before the last round.
- Who replaces a page deletes the old one, with its tests and its words. Keep a list of the old
  look. It has to be empty at the end.
- Say in the brief which decisions are final. Otherwise the benches open them again.

What collided for us, and what helps:

| Collision | Help |
|---|---|
| Two database changes with the same number | The lead gives out the numbers |
| Two benches wrote the same small helper | A list of shared helpers, with an owner each |
| One word list for all pages | One word file per area; merge word lists key by key, not line by line |
| A rule that lives in the app and on the server | A test that compares the two copies |

## The computer is a resource too

Nine benches started two type checks each on a laptop with 16 GB. The load went to 370, and
everything took many times longer. After that: two heavy jobs at a time, type checks in a queue,
two workers per test run. The same checks were faster than before. A simulator takes about 2 GB, so
two or three with a queue beat five.

## Measure before the screen claims it

- A number the user will trust needs a test first. For a score from 0 to 100, take the same thing
  twice. If the score moves by more than a point or two, show a coarser scale.
- Put a new number behind a switch. The page has to look finished with the switch off.
- For an AI feature: a fixed set of cases with known answers, the rule for the winner written down
  before the run, the price printed before the start, a hard limit, and answers saved so that
  nobody pays twice. Look at the wrong ones yourself. One "false alarm" was printed art, and that
  gave us the next idea to test.

## The last round

In this order, each by an agent that did not build the thing:

1. **Walk** the whole way with real data, from a fresh install to the end.
2. **Critic**, cold: only the brief and the app.
3. **Security and money**: who may call what, who can see whose data, what happens when a payment
   arrives twice.
4. **Words**, one reader per language.
5. **Edges**: smallest phone, largest text, light mode, no connection.
6. **Store pages** and legal texts against what the code does.

Check again only what a fix has touched. Then ask the user to use it on their own phone.

---

Part of Ghost Studio by Federico Vietti ([@effe-exe](https://github.com/effe-exe)), CC BY 4.0.
Keep this credit in copies and adaptations.
