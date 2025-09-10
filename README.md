# cypress-e2e



## Pre-requisites

Before you use this project you only need to have Node Js installed in your computer.
https://nodejs.org/es/download/


## Install the project

Install project dependencies with:
```
npm i
```

## Run the tests: 

### Run tests in debug mode using cpress UI: 
```
npm run cypress:open
```
### Run all tests in headless mode
```
npm run cypress:run
```
### Run tests having a given tag
```
npm run cypress:open -- --env Tags="@smoke"
```

## Genearte the html report: 
```
npm run report
```


## Best Practices

- Each test is independent and can run in isolation
- Page Object Model separates test logic from UI interactions
- Cucumber scenarios are written in business language
- Tests include proper waits and assertions
