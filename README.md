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