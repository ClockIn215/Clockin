# Molletta

*Molletta* is Italian for clothes peg. The app tells you when to hang the laundry out and
when to take it in before it rains.

It is a demo of [Ghost Studio](../../README.md), made with the skill in one night: research,
direction, Figma file, code and checks. It is in Italian.

![Six screens of Molletta, from the best hour to hang the laundry to everything taken in before the rain](screens.png)

## Run it

```bash
npm install
npm run dev
```

## What to try

1. The first screen says when to hang a T-shirt, and when it rains.
2. Choose the clothes. The best hour moves as you add heavier ones.
3. Hang them, then drag the hour. Wet cloth is darker and moves with the wind of that hour.
4. Add the hoodie. It can't dry before the rain, so the app offers to leave it inside.

## What is real and what isn't

- **The drying times are calculated**, in `src/model.ts`, from temperature, humidity, wind and
  sun with a standard evaporation formula. How much water each garment holds is an estimate,
  not a measurement.
- **The weather is an invented day in Milan**, so the demo always tells the same story. No
  forecast service is connected.
- **It has not been graded.** The cold evaluator of Phase 5 was not run, and the stops for
  approval between phases were skipped because this was a demo.

It was checked in a browser at 393 × 852, 375 × 667 and 1200 × 900.

## Credits

The clothes and the scenery are drawn in code. The typeface is
[Gabarito](https://fonts.google.com/specimen/Gabarito), under the SIL Open Font License.
The pictures studied for the direction are listed in [CREDITS.md](CREDITS.md).
