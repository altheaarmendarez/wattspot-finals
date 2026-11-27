# Predict, then run

Function: availability(stock) in StationsViewModel.js
What it does: turns a station's number of free plugs into a label and a level for the badge.

## Predictions (written before running)
1. availability(0) → I predict: { label: "Full right now", level: "full" }, because 0 matches the first if.
2. availability(1) → I predict: { label: "Only 1 plug free", level: "low" }, because 1 skips the first if and matches the second.
3. availability(5) → I predict: { label: "5 plugs free", level: "ok" }, because 5 matches neither if, so the last line runs and puts 5 into the text.
4. availability("0") → I predict: { label: "Full right now", level: "full" }, because it is still zero.

## Real output
Run in the browser Console on localhost:3000 (screenshot: predict-then-run.png).
1. availability(0) → {label: 'Full right now', level: 'full'}
2. availability(1) → {label: 'Only 1 plug free', level: 'low'}
3. availability(5) → {label: '5 plugs free', level: 'ok'}
4. availability("0") → {label: '0 plugs free', level: 'ok'}

## Mismatches
Predictions 1 to 3 matched.

Prediction 4 was wrong. I expected "0" to count as full, but the function uses ===, which checks the type as well as the value. The text "0" is not the number 0, so it skipped both if lines and fell through to the last line, which shows "0 plugs free" with the green ok level.

This is safe in the app right now because Supabase returns stock as a number. But if the data ever came in as text, a full station would look available. A fix would be to convert it first with Number(stock).