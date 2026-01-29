# Quiz-App---RunTime


align-items centers a flex item’s children, not the item itself.

border-radius: top-left top-right bottom-right bottom-left;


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
