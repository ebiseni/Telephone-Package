# Telephone Package – Observer Pattern (JavaScript)

## Project Overview

This project implements a Telephone system using JavaScript and demonstrates the Observer Design Pattern.

The Telephone class allows:

- Adding phone numbers
- Removing phone numbers
- Dialing phone numbers (only if previously added)
- Registering observers
- Notifying observers whenever a phone number is dialed

The goal of this project is to demonstrate how the **Observer Pattern** works in a practical scenario.

## Design Pattern Used

### Observer Pattern

The Observer Pattern is a behavioral design pattern where:

A **Subject** maintains a list of observers.
Observers are notified automatically when a change occurs in the subject.

### In This Project:

**Subject:** `Telephone`
**Observers:**
`PrintPhoneNumberObserver`
`NowDiallingObserver`

When a phone number is dialed, all registered observers are notified.

## Features

### AddPhoneNumber(phoneNumber)

Adds a new phone number to the telephone system.

- Prevents duplicate numbers.
- Stores numbers internally in an array.

### RemovePhoneNumber(phoneNumber)

Removes an existing phone number.

- If the number does not exist, nothing happens.

### DialPhoneNumber(phoneNumber)

Dials a phone number only if it has been added.

- If the number exists → observers are notified.
- If the number does not exist → displays an error message.

### Observer Management

The Telephone class includes:

`AddObserver(observer)`
`RemoveObserver(observer)`
`NotifyObservers(phoneNumber)`

### Expected Output

2347023232
Now Dialling 2347023232

## How It Works

1. A phone number is added to the Telephone.
2. Observers are registered using `AddObserver()`.
3. When `DialPhoneNumber()` is called:
   - The system verifies the number exists.
   - If valid, `NotifyObservers()` is triggered.
   - Each observer’s `update()` method runs.

4. Each observer reacts differently to the dial event.

This demonstrates loose coupling between the Telephone and the observers.

## Concepts Demonstrated

- Object-Oriented Programming (OOP)
- Observer Design Pattern
- Encapsulation
- Array manipulation in JavaScript
