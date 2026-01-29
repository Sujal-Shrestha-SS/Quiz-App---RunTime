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