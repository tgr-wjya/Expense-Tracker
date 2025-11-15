# WEEK 1: EXPENSE TRACKER CLI

# MONTH 1: JAVASCRIPT

# DAY 5 - 6 (13 - 14 NOVEMBER 2025)

## BUILT

I built an expense tracker CLI because I wanted to understand `.map` before moving on to the **weather API CLI** project. It's sort of preparing myself for the inevitable because I don't really understand `.map` even after finishing the **CSV Parser**.

## STRUGGLE

- I'm embarrassed to admit it but I thought that the parameter for `map` was some kind of magic words.
- I initially didn't thought that it just like `function` or other method like `reduce()` or `filter()`. And I stuck yesterday because of that misunderstanding.
- I also still tend to repeat myself, in a scenario where I don't need to use `.map` like **challenge number 3 and 4**.
  - My reasoning? I thought that the challenge wanted me to create a new array based on it but turns out I'm wrong.
- Naming convention sometimes do get me confused, but I'm glad that all is well.
- I didn't pick a consistent style for displaying the output which understandably caused a confusion.
  - Since it's just me, I don't felt the need to make it pretty, but after picking a consistent style like that I understand why its important.
  - I could lessen my pain by clearly separating the output.
- I still commented unnecessary stuff and didn't focus on the **why** as Gemini and Copilot recommend.
- I also misunderstand my own array. I'll learn the structure more then because I'll be dealing with an API.
- I didn't check the challenge requirement sometimes, **smh**.

## REALIZATION

- `.map` is easier than I thought, I clearly overthinking it as I explained previously.
- Let's hope that I could tackle the \*weather API CLI\*\* easier because I've understood `.map` now.

## DESIGN & FLOW

- No design and flow needed because I'm solving a challenge from Copilot to test my `.map` skill.
- Even if I did create the design and flow, for what reason, exactly?

## TIME

- Based on WakaTime, I've spent **4 hours 2 min** with this project over the span of 2 days.

## NEXT PROJECT

- Weather API CLI, here I come!!

## HONORARY MENTION

- There's really no honorary mention besides an LLM that helped me understand `.map` more clearly.
- The previous honorary mention on my **Calculator** project still stands of course, that doesn't mean I'll mention them in every project.
- Besides that, I think **WakaTime** really helps me during this.

## KEY TAKEAWAY

- This is where it gets interesting, I have a lot to catch up.
- Since I'm using `const` a lot in this project, I'll explain it more below:

  - `const` doesn't mean **immutable**. It only protects the variable name, or the connection to that variable.
  - It doesn't protect the contents of an array/objects.
  - Use `let` when you know you'll be **reassigning** your variable.
  - **The Decision Tree**
    - Do you need to reassign this variable later?
      - NO → Use `const`
      - YES → Use `let` ⚠️
        - Are you in a loop/iteration? → Consider using `reduce()` or `map()` to avoid `let`

- The structure of an array. I'll explain below:

  - An Array is an ordered list of items. The `expense` variable works as a filing cabinet.
    - ```javascript
      const Expense = [
        { ... },  // Drawer 0
        { ... },  // Drawer 1
        { ... }   // Drawer 2
      ];
      ```
  - The array itself (the **cabinet**) doesn't have "keys" like amount or category.
  - Its "keys" are just the drawer numbers, which called indexes.
  - You access a specific drawer (item) using its index: expenses[0].
  - An Object is **an unordered collection of key-value pairs**. These are the "files" inside each drawer.

    - ```javascript
      // This is Expense[0], the "file" in the first drawer
      {
        id: 1,
        description: "OpenAI Subscription",
        amount: 200,
        category: "AI"
      }
      ```

  - This is the thing that has the keys (or properties): `id`, `description`, `amount`, and `category`.
  - You access these properties using dot notation: `expenses[0].amount`.
  - This translates to: "Go to the Expense cabinet, open drawer 0, pull out the file, and read its amount."

- The **parameter name** for `.map` or `filter()` doesn't matter even if you have a duplicate naming but you still need to differentiate it to protect your sanity.
- Should've beautify my CLI output.
- I'm still inadequate for the naming convention.
- You can use `toFixed()` to round `Number`.
- I didn't set up any error catching at all in this project because it wasn't needed.
- You can wrote a condition without using an `if`.

  - ```javascript
    const expensesByCategory = expenses.filter((item) => {
      return item.category === "AI"; // Directly filtered it without using `if`
    });

    const expensiveItem = expenses.filter((item) => {
      return item.amount >= 210; // Same as this
    });

    // Example with `if`
    function checkAge(age) {
      if (age >= 18) {
        return age;
      }
    }
    ```

  - Use `Set` if you ever deal with an entry but doesn't want to show the duplicate.

---

<div align=center>

_Tegar Wijaya Kusuma - Backend Engineer_

**[My Profile](https://github.com/tgr-wjya)** | **[My Website](https://tgr-wjya.github.io/)**

_13 - 14 November 2025_

_My Journey To Mastering JavaScript/TypeScript_

**[<- Previous: CSV Parser](https://github.com/tgr-wjya/csv-parser)** | **[Next: Weather API CLI ->](https://github.com/tgr-wjya/weather-cli)**

</div>
