# Quiz-App---RunTime


align-items centers a flex item’s children, not the item itself.

border-radius: top-left top-right bottom-right bottom-left;

# Options display theory
{options.slice(0, 2).map(option => (
  <OptionsBlock key={option}>
    {option}
  </OptionsBlock>
))}

{options.slice(2, 4).map(option => (
  <OptionsBlock key={option}>
    {option}
  </OptionsBlock>
))}


Given:
options = ["Chelsea", "PSG", "Fluminense", "Palmeiras"]


Row 1
slice(0,2) → ["Chelsea", "PSG"]


Row 2
slice(2,4) → ["Fluminense", "Palmeiras"]


Result

Chelsea        PSG
Fluminense     Palmeiras


Inside map, you return something

You are returning JSX:
<OptionsBlock key={option}>
  {option}
</OptionsBlock>

So after mapping, React gets
[
  <OptionsBlock key="Chelsea">Chelsea</OptionsBlock>,
  <OptionsBlock key="PSG">PSG</OptionsBlock>,
  <OptionsBlock key="Fluminense">Fluminense</OptionsBlock>,
  <OptionsBlock key="Palmeiras">Palmeiras</OptionsBlock>
]


# Options disabled theory

1️⃣ The ! operator

! is the logical NOT operator.

It converts a value to boolean and inverts it.

!true      // false
!false     // true
!0         // true    (because 0 is falsy)
!"hello"   // false   (non-empty string is truthy)


2️⃣ Double NOT !!

The first ! inverts the truthiness.

The second ! flips it back.

Result: any value converted to a true boolean (true or false).

!!0        // false
!!""       // false
!!"Hello"  // true
!!null     // false
!!undefined// false
!!42       // true

So !!selectedOption converts selectedOption into true or false. (boolean value)

# Use of arrow function in onClick but not in borderColor

<OptionsBlock onClick={() => handleClick(option)} />

Why an arrow function is needed here:

onClick expects a function reference, not the result of a function call.

If you did:
onClick={handleClick(option)} // ❌ WRONG

JS will call handleClick(option) immediately when React renders, instead of waiting for the click.

The arrow function () => handleClick(option) wraps the call so it only executes when clicked.

✅ Key: Arrow function creates a new function that runs later.

2️⃣ borderColor={getBorderColor(option)}
borderColor={getBorderColor(option)}

Why no arrow function here:

borderColor is just a value prop, not an event handler.

We want the result immediately — React needs a color string now, not a function to call later.

getBorderColor(option) returns '#22c55e' or '#ef4444' → this is the actual value that styled-components uses.


# handleClick(option)

setSelectedOption(option) only runs if selectedOption is falsy (null or undefined).

The if check is there to block further selection.

First click works, all subsequent clicks do nothing.


# props in styled components

Example:
const Box = styled.div`
  border: 2px solid ${props => props.borderColor};
`;

<Box borderColor="red" />

Here’s what happens under the hood:

Styled-components creates a CSS rule.

It calls the function with:

props = {
  borderColor: "red",
  // other props may be here too
}

The function returns "red" → becomes:

border: 2px solid red;

2️⃣ How styled-components parses ${...}

Anything inside ${...} is actual JavaScript that runs during render.

Styled-components passes the props object to a function if you give it one:

border: 2px solid ${props => props.borderColor};

This is a function that receives props and returns the value you want in CSS.

Styled-components will call this function internally and inject the returned value into the final CSS.

3️⃣ Why ${props.borderColor} doesn’t work

In that case, props is not defined in the current scope.

Styled-components doesn’t automatically know what props is outside a function.

Result: ReferenceError: props is not defined

✅ The arrow function is what gives you access to the component props inside styled-components.

2️⃣ What props is

props is not the function.

props is the parameter of the function — it represents the props object passed to the styled component.

When styled-components calls your arrow function:
props => props.borderColor

It passes in:

props = { borderColor: "#22c55e", ... }

The function returns "#22c55e" → gets inserted as the CSS value.


# key prop in React

key is a special prop reserved by React itself.

React uses it internally to:

identify components

track them between renders

decide whether to reuse or recreate a component

2️⃣ Why it’s “special”

Unlike normal props:
<MyComponent title="Quiz" />

key:

❌ is not passed to your component

❌ cannot be accessed via props

✅ is consumed only by React

function MyComponent(props) {
  console.log(props.key); // undefined ❌
}


1️⃣ What is key in React (in simple terms)

key is a special prop that React uses to identify a component instance.

React’s internal question is:

“Is this the same component as before, or a new one?”

The answer comes from key.

2️⃣ What key={activeTopic} literally means

<QuizBlock key={activeTopic} activeTopic={activeTopic} />

Here:

activeTopic might be "HTML", "CSS", "JS", "React"

So React sees:
<QuizBlock key="HTML" />

Then later:
<QuizBlock key="CSS" />

👉 Different key = different component

3️⃣ What React does internally
When key stays the same

<QuizBlock key="HTML" />
→ <QuizBlock key="HTML" />

React thinks:

“Same component → keep state”

✔ useState values remain

When key changes

<QuizBlock key="HTML" />
→ <QuizBlock key="CSS" />

React thinks:

“This is NOT the same component”

So React:

Unmounts the old QuizBlock

Destroys all its state

Mounts a brand-new QuizBlock

Result:
useState(0)        // resets
useState(null)     // resets

4️⃣ Why this fixes your problem perfectly

Without key:

React reuses the same component

currentIndex stays whatever it was

You must manually reset it

With key:

New topic = new component

State resets automatically

No useEffect

No warnings


# !selectedOption

What does !selectedOption mean?

! is the logical NOT operator.

It converts a value to true or false, then flips it.

Truth table for your case:
selectedOption value	Boolean value	!selectedOption
null	false	true ✅
undefined	false	true ✅
"" (empty string)	false	true ⚠️
"Chelsea"	true	false ❌
"PSG"	true	false ❌

What !!selectedOption does

!! means:

“Convert this value into a strict boolean”

in our isAnswered prop we passed {!!selectedOption} because we need to pass a boolean value to it
because React DOM elements (like <button>, <input>) expect boolean attributes:


# Replacing selectedOption state with answers state

Right now, your state looks like this:
const [currentIndex, setCurrentIndex] = useState(0);
const [selectedOption, setSelectedOption] = useState(null);

selectedOption is global for the whole quiz, not tied to a specific question.

When you move to the next question, you do:

setSelectedOption(null);


That resets the option state for all questions, not just the current one.

So when you go back to Question 1, selectedOption is null again → you can pick an option again.

2️⃣ What we need instead

We need state per question — so each question remembers what option was selected.

✅ Solution: Use an object keyed by question ID

Instead of a single selectedOption, use:
const [answers, setAnswers] = useState({});


answers is an object where:
answers[questionId] = selectedOptionForThatQuestion


Example after answering first question (id = 1):
answers = { 1: "Chelsea" }

3️⃣ Update Options to use per-question state

<Options
  options={currentQuestion.options}
  correctAns={currentQuestion.answer}
  selectedOption={answers[currentQuestion.id]}  // current question's answer
  setSelectedOption={(option) =>
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }))
  }
/>


4️⃣ Update navigation logic
const handleNext = () => {
  if (!answers[currentQuestion.id]) return; // cannot move forward if unanswered
  if (currentIndex < questions.length - 1) {
    setCurrentIndex(prev => prev + 1);
  }
};


5️⃣ Benefits of this approach

✅ Each question remembers the answer

✅ Cannot skip unanswered questions

✅ Going back shows previously selected option

✅ Easy to calculate score at the end

6️⃣ Mental model
answers = {
  1: "Chelsea",
  2: "PSG",
  3: "Palmeiras"
}


currentIndex just controls which question is shown

answers[currentQuestion.id] is the state for that question


# setSelectedOption prop code explained

setSelectedOption={(option) =>
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: option
    }))
}


1️⃣ Context

answers is a state object in QuizBlock:

const [answers, setAnswers] = useState({});

Its shape is like this:
answers = {
  1: "Chelsea",
  2: "PSG"
};


Each key is a question ID and the value is the selected option for that question.

currentQuestion.id is the ID of the current question.

option is the answer the user just clicked.

2️⃣ Step by step breakdown

(option) => 

This is an arrow function that receives the clicked option as its parameter.

setAnswers(prev => ...)

setAnswers can take a function: prev => newState

prev is the current state of answers

Using a function ensures we always get the latest state, which is important if multiple clicks happen quickly.

({
  ...prev,
  [currentQuestion.id]: option
})


a) ...prev

This is the spread operator

It copies all existing key-value pairs from answers into the new object

Example:

prev = { 1: "Chelsea" }
new object = { ...prev } // { 1: "Chelsea" }


b) [currentQuestion.id]: option

This adds or updates the key corresponding to the current question

Example:

currentQuestion.id = 2
option = "PSG"


After spreading prev, we add/update the key:
{
  ...prev,             // {1: "Chelsea"}
  2: "PSG"             // add new key
}
// Result: {1: "Chelsea", 2: "PSG"}


If the key already exists (user revisits the question), it overwrites the previous value.

✅ Why this pattern is important

Immutable update

We don’t directly modify answers

We create a new object, which is required in React to trigger re-render.

Keeps all previous answers

...prev ensures we don’t lose answers for other questions.

Dynamic key updates

[currentQuestion.id] allows us to update any question without hardcoding keys.

3️⃣ Visual Example

Suppose answers initially:

answers = { 1: "Chelsea" }

User clicks on Question 2, option "PSG":

setAnswers(prev => ({
  ...prev,
  [2]: "PSG"
}))


Step by step:

...prev → {1: "Chelsea"}

[2]: "PSG" → {1: "Chelsea", 2: "PSG"}
✅ Perfect, state updated correctly.

4️⃣ Summary in plain English

When a user selects an option, take the current answers object, copy all existing answers, and set/update the current question’s answer.

Keeps all previous answers safe ✅

Updates the current question ✅

React re-renders ✅

# onClick mental model

One-line mental rule 🧠

onClick={fn} → pass the function

onClick={fn()} → run the function now ❌

onClick={() => fn(arg)} → delay + pass args ✅

# onClick actual working explained with arrow function

👉 The arrow function controls when the logic runs.
onClick only tells React when to call whatever you give it.

Who does what (clear separation)
1️⃣ onClick

Just a prop name

React says:

“When a click happens, I will call the value stored in onClick”

That’s all.