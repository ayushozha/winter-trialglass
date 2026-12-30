# Trialglass

Forecast a trial effect using comparable studies and see how strongly one noisy estimate pulls the result.

Built for [AI & Social Science Prediction League](https://www.drivendata.org/competitions/317/ai-social-science-prediction-league/).

## Run locally

Run `python -m http.server 8000` in this folder. Open http://localhost:8000 in a browser. Run `node --test engine.test.mjs` for unit tests.

## Method

The model assumes one shared underlying effect. It weights each study by inverse variance after adding a between-study variance term. A normal prior shrinks the effect toward zero. The forecast includes posterior uncertainty, between-study variation and the new trial’s sampling error. The equal-effect assumption may be poor across populations. Choose effects measured in the same units. All example numbers are fictional.

For batch inference use python forecast.py forecaster_questions.csv priors.json forecasts.csv. The JSON object maps each question_id to an object with studies as pairs of estimate and standard error and the parameters tau and noise. Use the browser download as one such object. Missing questions halt the run before any output is written. This deliberately requires an evidence review for every question.

## Scope

March 1 is the first forecast lock date. The midnight time is a conservative planning cutoff. Enter the Open division, review eligibility, download the full question set after its January update, provide comparable estimates and submit all forecasts on DrivenData when submissions open in late January. No competition data are bundled.

The browser examples are synthetic. No credentials or external requests are needed for the demo. OpenAI Codex developed this project. The code is released under MIT. Fonts remain under their accompanying OFL licenses.
