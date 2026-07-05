# Checkpoint: Building React Apps with TypeScript

## Description

This project converts two React JavaScript components into TypeScript components.

The components converted are:

1. Greeting component
2. Counter component

## Steps to Convert React JavaScript to TypeScript

1. Rename JavaScript component files from `.js` or `.jsx` to `.tsx`.
2. Identify the props used in each component.
3. Create TypeScript interfaces for props.
4. Identify the state used in class components.
5. Create TypeScript interfaces for state.
6. Add proper TypeScript types to props, state, and methods.
7. Fix JSX return formatting where necessary.
8. Import and use the TypeScript components inside `App.tsx`.
9. Run the project to confirm there are no TypeScript errors.

## Components

### Greeting Component

The Greeting component receives a `name` prop.  
The prop is typed using the `GreetingProps` interface.

### Counter Component

The Counter component uses state.  
The state contains a `count` value, which is typed as a number using the `CounterState` interface.

## How to Run the Project

```bash
npm install
npm run dev