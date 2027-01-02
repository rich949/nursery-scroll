// What every word means, line by line, in the same order as langs.js (48 scene lines per language).
// Meanings are split by "/". ":2" means the meaning covers two words. Japanese and Chinese spell out word=sound=meaning.
const GLOSS = {
el: `hello:2/what/shall I bring you:3
a/coffee/filter/with/milk/please
for/here/or/to take away:2
for/here/please
something/to eat:2
no/thank you/that's all
three/and/fifty
can I/pay:2/with/card
hi/not/we know each other/do we/what are you called:3
my name is:2/{n}/nice to meet you
from/where/are you
I'm/from/London:2/and you
I/am/from/here/do you like:2/the/city
yes/it/I love/the/food/is/very/good
you speak/very/good/Greek/are you learning/a long time:2
no/only/a few/weeks/I make/many/mistakes
hello:2/can I/help you:3
yes/please/how/do I go/to the/station
go/straight on/and/then/at the/second/side street/left
at the/second/left/is it/far
ten/minutes/on foot:3/or/you can/take:2/the/bus
which/bus/should I take:2
the/twelve/it stops/right/there
great/thank you/for/the/help
good morning/what/shall I get you:3
how much/are/the/tomatoes
two/euros/a/kilo
half/kilo/please
try/one/they're/very/sweet
mmm/delicious/give/me/one/kilo
do you want/a bag
no/I have one/thank you
everything/good
sorry/not/I ordered/this
oh/sorry/what/had you/ordered
the/fish/and/I have/an allergy/to/nuts:2
of course/it/I'll change/right away
thank you/not/I'm in a hurry
shall I bring you:3/something/to drink:2/while/you wait
yes/a little/water/please
hello:2/how/can I/help you:3
hurts/the/throat/my/do you have/something/for it:2
since/when/you/does it hurt
since/yesterday/and/I have/a bit of/cough
do you have/a fever
not/I think
take it:3/three/times/a/day/after/the/food
sorry/can you/say it:3/again/more/slowly`,
es: `hello/what/shall I get you:2
a/coffee/with/milk/please:2
to/have/here/or/to take away:2
to/have/here/please:2
something to eat:3
no/thank you/that/is/all
it's/two/euros
can I/pay/with/card
hello/I think:2/we don't know each other:3/what are you called:3
my name is:2/{n}/nice to meet you:2
from/where/are you
I'm/from/London/and you:2
I/am/from/here/do you like:2/the/city
yes/I love it:2/the/food/is/very/good
you speak/very/well/have you spent/a long time:2/learning
no/only/a few/weeks/I make/many/mistakes
hello/you/can I/help
yes/please:2/how/do I get/to the:2/station
go/straight on:2/and/take/the/second/on the:2/left
the/second/on the:2/left/is it/far
at/ten/minutes/walking/or/you can/take/the/bus
which/bus/do I take
the/number/twelve/it stops/right there:2
great/thank you/for/your/help
good morning:2/what/shall I get you:2
how much:2/are/the/tomatoes
at/two/euros/a/kilo
half/kilo/please:2
try/one/they're/very/sweet
mmm/how/delicious/actually/give me/a/kilo
do you need/a/bag
no/already/I have/one/thank you
is/everything/good
sorry/this/isn't:2/what:2/I ordered:2
oh/I'm sorry:2/what/had you/ordered
the/fish/and/I have/an allergy/to the:2/nuts:2
of course/for you/it/I'll change/right away:2
thank you/there's no:2/rush
shall I bring you:2/something/to drink:2/while/you wait
yes/a bit of:3/water/please:2
hello/how:2/can I/help you
to me/hurts/the/throat/do you have/something/for/that
since/when/you/does it hurt
since/yesterday/and/I have/a bit of:3/cough
do you have/a fever
I think:2/not
take/this/three/times/a/day/after:2/eating
sorry/can you/repeat it/more/slowly`,
cy: `hello/what/will you have:2
coffee/with/milk/please:4
here/or/to take away:2
here/please:4
something to eat:3
no thanks:2/that's all:2
three pounds:2/fifty:2/please
can I:2/pay/by card:2
hi/I don't think:5/that we've met:5/what's:2/your name:3
{n}/I'm:2/nice to meet you:4
from where:2/do you come:3
I come:3/from London:2/and you:2
I come:3/from here:3/do you like:3/the city
yes/I love it:4/is the/food/really good:3
you speak:3/well:2/have you been:4/learning:2/for a long time:3
no:2/only:2/a few/weeks/I make:3/lots of:2/mistakes
hello/can I:2/help
yes/please:4/how do I get:3/to the/station
go/straight on:3/then/take/the second:2/on the left:3
the second:2/on the left:3/is it:2/far
ten/minutes/on foot:2/or/you can go:3/on the bus:3
which bus:2/goes:2/to the/station
number/twelve/it stops:2/right there:2
great/thanks/for/your/help
good morning:2/what/will you have:2
how much/are the/tomatoes
two pounds:2/a kilo:2
half/a kilo/please
taste/one/they're:2/sweet/very
mmm/delicious/I'll take:2/a kilo/instead:3
do you want:3/a bag
no thanks:2/I have one:4
is/everything/all right:2
sorry/not/this/I ordered:2
oh/I'm sorry:4/what/did you order:2
the/fish/and/I'm:2/allergic/to/nuts
of course:2/I'll change it:3/right away:2
thank you/there's no:2/hurry
would you like:2/something/to drink:2/while you wait:2
yes/water/please:4
hello/how/can I:2/help
there's/throat/sore/with me:2/is there/something/with you:2/for it:2
since when:2/is it sore:2
since/yesterday/and/there's/a bit of:3/cough/with me:2
is there/fever/with you:2
I don't:3/think so:2
take/this/three times:2/a/day/after:2/food
sorry/can you:2/say/that/again/slower:2`,
fr: `hello/what:2/can I get you:3
hello/a/coffee/with/milk/please:3
to have here:2/or/to take away:2
to have here:2/please:3
something:2/to eat:2
no/thank you/that's/all
that's:2/three/euros/fifty
I/can/pay/by/card
hi/I/think/that we/don't know each other:4/you/are called/what
me/it's/{n}/nice to meet you
you/come/from where
I/come/from/London/and you:2
me/I/am/from here/you/like/the/city
yes/I love it/people/eat/really/well/here
you/speak/well/you/learn/for/a long time
no/for/a few/weeks/only/I/make/lots/of mistakes
hello/I/can/you/help
yes/please:3/how/I/go/to the:2/station
go/straight on:2/then/take/the/second/on the left:2
the/second/on the left:2/it's/far
ten/minutes/on foot:2/or/you/can/take/the/bus
I/take/which/bus
the/number/twelve/it/stops/right/there
great/thank you/for/your/help
hello/what:2/can I get you:3
hello/they/are/how much:2/the/tomatoes
two/euros/a/kilo
a/half kilo/please:3
try/one/they/are/very/sweet
mmm/delicious/give me/a/kilo/after all
you/need:2/a/bag
no/thank you/I've got:2/one
everything/is going/well
sorry/this/isn't:2/what:2/I've/ordered
oh/I'm:2/sorry/you/had/ordered/what
the/fish/and/I'm:2/allergic/to/tree nuts:3
of course:2/I/for you/change/that/right away:3
thank you/there's no rush:4
I/you/bring/something:2/to drink:2/while you wait:2
yes/some/water/please:3
hello/I/can/you/help
hello/I have/pain/in the:2/throat/you/have/something:2/for/that
you/have/pain/since/when
since/yesterday/and/I/cough/a bit:2
you/have/a:2/fever
I/don't think so:3
take/that/three/times/a/day/after/the/meals
sorry/you/can/repeat/more/slowly`,
it: `hello/what/shall I give you:2
a/cappuccino/please:2
it/are you having/here/or/to take away:3
here/please:2
something to eat:3
no/thank you/that's all:2
it's/one/euro/and/eighty
can I/pay/with/the/card
hello/I think:2/we don't know each other:3/what are you called:3
my name is:2/{n}/nice to meet you
from/where/are you
I'm/from/London/and you:2
I/am/from/here/do you like:2/the/city
yes/it/I love/you eat:2/really well
you speak/well/have you studied/for long:2
no/only/for/a few weeks:2/I make/lots of/mistakes
hello/can I/help you
yes/thank you/how/do I get/to the/station
go/straight on:2/then/take/the/second/on the left:2
the/second/on the left:2/is it/far
ten/minutes/on foot:2/or/you can/take/the bus
which/bus/do I take
the/number/twelve/it stops:2/right/there
perfect/thank you/for/the help
good morning/what/shall I give you:2
how much/cost/the/tomatoes
two/euros/a/kilo
half/kilo/please:2
try/one/they're/very sweet
mmm/how/delicious/let's make it/a/kilo
do you need:2/a/bag
no/I have one:2/already/thank you
everything/good
sorry/it isn't:2/what:2/I've/ordered
oh/I'm sorry:2/what/had you/ordered
the/fish/and/I have/an allergy/to/tree nuts:3
of course/it, for you/I'll change/right away
thank you/there's no:2/rush
shall I bring you:2/something/to drink:2/while/you wait
yes/a bit:2/of water/please:2
hello/how/can I/help you
to me/hurts:2/the/throat/do you have/something
for/how long:2/you/does it hurt:2
since/yesterday/and/I have/a bit of:3/cough
do you have/a/fever
I don't think so:2
take/this/three/times/a/day/after/the/meals
sorry/can you/repeat/more/slowly`,
de: `hello/what/would you like:2
a/coffee/with/milk/please
to/drink here/or/to/take away
to/drink here/please
something/to eat:2/with it
no/thank you/that/is/all
that/makes/three/euros/fifty
can/I/with/card/pay
hi/I/think/we/know/each other/not yet:2/what/are called/you
I/am/{n}/nice to meet you:2
from where/come/you
I/come/from/London/and you:2
I/am/from/here/do you like:2/the/city
yes/totally/the/food/is/really/good
you/speak/well/are learning/you/for long:2
no/only/for/a few:2/weeks/I/make/many/mistakes
hello/can/I/you/help
yes/please/how/get/I/to the/station
go:2/straight on/then/the/second/left
the/second/left/is/it/far
ten/minutes/on foot:2/or/you/take/the/bus
which/bus/take/I
the/twelve/it/stops/just/over there:2
great/thank you/for/your/help
good morning:2/what/would you like:2
what/do they cost/the/tomatoes
two/euros/a/kilo
a/half/kilo/please
try some:3/they/are/really/sweet
mmm/delicious/then/take/I/a/kilo
need/you/a/bag
no/thank you/I/have/one/with me
is/everything/all right:2
sorry/that/have/I/not/ordered
oh/I'm sorry:4/what/had/you/ordered
the/fish/and/I/have/a/nut allergy
of course/I/bring/you/right away/the right one:2
thank you/no/rush
should/I/you/meanwhile/something/to drink:2/bring
yes/a/water/please
hello:2/how/can/I/help
I/have/a sore throat/have/you/something/for it
since/when/have/you/it
since/yesterday/and/I/have/a bit of:2/a cough
have/you/a fever
I/think/not
take:2/that/three times/a/day/after/the/food
sorry/can/you/that/again:2/more slowly/say`,
pt: `hello/what:2/will it be:2
a/milky coffee:3/please:2
is it/to/have/here/or/to take away:2
it's/to/have/here/please:2
something:2/to eat:2
no/thank you/that's/all
it's/one/euro/and/eighty
can I/pay/with/card
hello/I think:2/we don't know each other:3/what are you called:3
my name is/{n}/nice to meet you:2
from/where/are you
I'm/from/London/and you:2
I/am/from/here/do you like/the/city
yes/I love it/the/food/is/really/good
you speak/well/are you learning:3/for/a long time:2
no/only/for/a few/weeks/I make/many/mistakes
hello/can I/help
yes/please:2/how/do I get/to the/station
go/straight on:3/and/turn/at the/second/on the/left
at the/second/on the/left/is it/far
ten/minutes/on foot:2/or/you can/catch/the/bus
which/bus/do I catch
the/number/twelve/it stops/right/there
great/thank you/for the/help
good morning:2/what:2/will it be:2
how much:2/are/the/tomatoes
at/two/euros/a/kilo
half/kilo/please:2
try/one/they're/very/sweet
mmm/how/good/actually/I'll take/a/kilo
do you need:2/a/bag
no/already/I have one/thank you
is/everything/good
sorry/it wasn't:2/this/that/I/ordered
oh/I'm sorry:2/what:4/did you order
the/fish/and/I have/an allergy/to/nuts:2
of course/I'll change it/right away
thank you/there's no:2/rush
shall I bring you/something:2/to drink:2/while/you wait
yes/a bit of:3/water/please:2
hello:2/how/can I/help
hurts/the/throat/do you have/something:2/for/that
for/how long:2/you/does it hurt
since/yesterday/and/I have/a bit of:3/cough
do you have/a fever
I think:2/not
take/this/three/times/a/day/after/the/meals
sorry/can you/repeat/more/slowly`,
nl: `hello/what/can it be:3
a/coffee/with/milk/please
for/here/or/to take away:4
for/here/please
something/to eat:2/with it
no/thank you:2/that's all:3
that's:2/then/three/euros/fifty
can/I/with/card/pay
hello/I think:2/know/we/each other/not yet:2/what are you called:3
I/am/{n}/nice/to meet you:3
where/do you come:2/from
I/come/from/London/and you:2
I/come/from here/do you find:2/the/city/nice
yes/great/the/food/is/really/tasty
you/speak/it/well/are you learning:2/it/for long:2
no/only/a few:2/weeks/I/make/many/mistakes
hello/can/I/you/help
yes/please/how/get/I/to/the/station
go/straight on/and/then/the/second/left
the/second/left/is/it/far
ten/minutes/walking/or/you/can/the/bus/take
which/bus/must/I/take
number/twelve/it/stops/there
great/thank you/for/your/help
good morning/what/can it be:3
what/do they cost/the/tomatoes
two/euros/a/kilo
a/half/kilo/please
try one:4/they/are/very/sweet
mmm/delicious/make it:3/a/kilo
do you:2/a/bag/need
no/I/have/one already:3/thank you:2
is/everything/all right:2
sorry/this/have/I/not/ordered
oh/I'm sorry:3/what/had/you/ordered
the/fish/and/I/have/a/nut allergy
of course/I/bring/right away/the right one:2
thank you:2/no/rush
shall/I/something/to drink:2/bring/while/you/wait
yes/a glass of:2/water/please
hello/with what/can/I/you/help
I/have/a sore throat/do you have:2/that/something/for
how long:2/have/you/that/already
since/yesterday/and/I/cough/a bit:2
have/you/a fever
I/don't think so:3
take/this/three/times/a/day/after/the/food
sorry/can/you/that/again:3/say/but/more slowly`,
sv: `hello/what/would you like:5
a/coffee/with/milk/please
will/you/drink/here/or/take away:2
drink/here/please
something/to eat:2
no/thank you/that's all:4
that's:2/forty-five/kronor
can/I/pay/with/card
hello/I/think/not/that/we/have/met/what are you called:3
I'm called:2/{n}/nice to meet you:3
where/do you come:2/from
I/come/from/London/and you:2
I/am/from here/do you like:2/the city
yes/I/love/it/the food/is/really good
you/speak/well/have/you/studied/Swedish/long
no/only/a few/weeks/I/make/many/mistakes
hello/can/I/help/you
yes/please/how/get/I/to/the station
go/straight on:2/and/take/then/the second/on the left:2
the second/on the left:2/is/it/far
ten/minutes/on foot:2/or/else/can/you/take/the bus
which/bus/should/I/take
number/twelve/it/stops/right/there
great/thank you/for/the help
good morning:2/what/would you like:5
what/do they cost/the tomatoes
forty/kronor/a kilo
a/half/kilo/please
try/one/they/are/really sweet
mmm/how/delicious/I/take/a/kilo/instead:2
need/you/a/bag
no/thank you/I/have/one
is/everything/good/here
sorry/this:2/have/I/not/ordered
oh/sorry/what/did you order:2
the fish/and/I/am/allergic/to/nuts
of course/I/change/it/right away
thank you/there's:2/no/rush
shall/I/bring:2/something/to drink:2/while/you/wait
yes/a little/water/please
hello/what/can/I/help/you/with
I/have/pain/in/the throat/do you have:2/something/for/it
how long:2/have/you/had/pain
since/yesterday:2/and/I/cough/a little
have/you/a fever
I/don't think so:3
take/this:2/three/times/a/day/after/the food
sorry/can/you/say/it/again/a little/slower`,
pl: `hello/what/can I get you
coffee/with milk:2/please
to have here:2/or/to take away:2
to have here:2/please
something to eat:3
no/thank you/that's/all
fourteen/zloty
can I/pay/by card
hello/I think/we don't know each other:3/what's your name:4
my name is:3/{n}/nice to meet you:2
from where/are you
I'm/from/London/and you:2
I/am/from here/do you like:3/the city
yes/very much/the food/is/really/good
well/you speak/for long/are you learning:2
no/only/a few/weeks/I make/a lot of/mistakes
hello:2/can I/with something:2/help
yes/please/how/to get/to/the station
please/go/straight on/and/then/into/the second/street/on the left:2
into/the second/on the left:2/is it:2/far
ten/minutes/on foot/or/you can/go/by bus
by which/bus
number/twelve/it stops:2/there
great/thank you/for/the help
good morning:2/what/can I get you
how much:2/are/the tomatoes
eight/zloty/for/a kilo
half/kilo/please
please/try/they're/very/sweet
mmm/delicious/then/actually/please/a kilo
shall I give you/a bag
no/thank you/I have/my own
is/everything/all right:2
sorry/this/isn't:2/my/order
oh/very/sorry/and/what/was it meant to be:2
the fish/and/I have/an allergy/to/nuts
of course/right away/I'll change it
thank you/there's no:2/rush
shall I bring/something/to drink:2/meanwhile:2
yes/please/a little/water
hello:2/with what:2/can I/help
hurts/me/the throat/is there:2/something/for/it
since/when/does it hurt
since/yesterday/and/I have/a slight/cough
is there:2/a fever
probably/not
please/this/take/three/times/a day/after/food
sorry/could you:2/repeat/a little/slower`,
tr: `hello/what/will you have
with milk/a/coffee/please
here:2/will you drink/to take away:2
here/I'll drink
to eat/something:2/would you like:2
no/thank you/that's all:2
a hundred/fifty/lira
by card/can I pay:2
hello/I think/we haven't met/your name/what
I'm/{n}/nice to meet you:2
where are you from
I'm from London/and you:2
I/am from here/the city/do you like:2
yes/a lot/I like it/the food/really/good
well/you speak/for a long time:3/are you learning
no/only/a few/weeks/many/mistakes/I make
hello/can I help:3
yes/please/to the station/how/do I go
straight on/go/then/at the second/street/left/turn
at the second/street/left/is it far:2
walking/ten/minutes/or:2/the bus/you can take
which/bus/should I take
twelve:2/number/just/there/it stops
great/your help/for/thank you
good morning/what/shall I give you
tomatoes/how much:2
a kilo/sixty/lira
half/kilo/please
one:2/try/very/they're sweet
mmm/very/delicious/one/kilo/make it/then:2
a bag/do you need:2
no/I have one:2/thank you
everything:2/is it all right:2
sorry/I/this/didn't order:2
oh/I'm sorry:2/what/did you order:2
fish/and also:2/to nuts/an allergy/I have
of course/right away/I'm changing it
thank you/there's no rush:2
while you wait/to drink/something:2/shall I bring:2
yes/a little/water/please
hello/how/can I help:2
my throat/hurts/for this:2/something:2/is there:2
since when:2/does it hurt
yesterday/since/a bit/also/I'm coughing
your fever/do you have:2
I don't think so
this/a day/three/times/meals/after/take
sorry/more/slowly/can you repeat:3`,
ko: `hello/what/shall I give you
milky coffee/one/cup/please give me
are you having it here:2/or/is it to take away
I'll have it here:2
something to eat:2/do you need
no/I'm fine/that/is all
4,500/won
by card/pay/can I
hello/first time/meeting/I think:2/your name/what is it
my/name/{n}/nice to meet you
from where/did you come
from London/I came/where/are you from
I/here/am a person/this/city/do you like
yes/really/I like it/the food/really/is tasty
Korean/you speak well/for long/have you learned
no/a few/more than that many weeks/it hasn't been:2/a lot/I make mistakes
hello/shall I help you
yes/please/to the station/how/do I go
straight on/go, then/second:2/at the side street/to the left/go
at the second:2/left/is it far
on foot/ten/minutes/the bus/take/you can
which number:2/bus/do I take
twelve/number/just/over there/it stops
oh/yes/for helping/thank you
welcome:2/what/shall I give you
tomatoes/how much are
one/kilo/6,000/won
500/grams/please give me
one/try:2/really/they're sweet
mmm/it's delicious/just/one/kilo/please give me
a bag/do you need
no/I have one/thank you
the food/is it all right
sorry, but/I/ordered/the thing/it isn't
oh/I'm sorry/what/did you order
fish/and/nuts, and/peanut/allergy/I have
yes/right away/I'll change it for you:2
thank you/take your time:2
waiting/while/something to drink:2/a little/shall I give you
yes/water/a little/please give me
hello/where/does it feel bad
my throat/hurts/medicine/do you have
since when/has it hurt
since yesterday/a cough too/a bit/I have
a fever/do you have
not/I think:2
this/a day/three/times/after meals/take
sorry, but/slowly/again/please say it:2`,
ar: `hello/shall I get you/what
coffee/with milk/please:2
here/or/take away:2
here/please:2
would you like/to eat/something
no/thank you/that's all:2
sixty/pounds
can/I pay/by card
hello/I think/we haven't met:2/before:2/your name/what
my name is/{n}/nice to meet you
you/from where
I'm/from/London/and you
I'm/from/here/the city/do you like it
yes/I love it/a lot/the food/good/very
your speaking/is nice/are you learning/for long:2
no/for/a few/weeks/only/I make mistakes/a lot
hello/can I/help you
yes/please:2/do I go/to the station/how
walk/straight on:2/and then/second/left
second/left/is it/far
ten/minutes/walking/or/you can/take/the bus
do I take/bus/which number
number/twelve/it stops/there/just:2
great/thank you/for/the help
good morning:2/shall I get you/what
the tomatoes/how much
a kilo/for twenty/pounds
half/kilo/please:2
try/one/sweet/very
mmm/delicious/very/make it/a kilo
shall I get you/a bag
no/I have/one/thank you
everything/all right
sorry/not/this/that/I ordered
sorry/very/was/the order/what
the fish/and I have/an allergy/to/nuts
of course/I'll change it/right away
thank you/there's no/rush
shall I get you/something/to drink/until:2/the food/comes
yes/a little/water/please:2
hello/can I/help you/how
my throat/hurts me/do you have/something/for the throat
does it hurt you/since/when
since/yesterday/and I have/a cough/a bit
do you have/a fever
I don't think so:2
take/this/three/times/in/the day/after/food
sorry/could you/again/but/slowly`,
hi: `hello/what/will have/you
a/milk/with/coffee/please give me
right here/will you drink/or/shall I pack it to take away:3
right here/please
something/to eat:3
no/thank you/that's all:3
eighty/rupees/it comes to
(question)/card/by/payment/is it possible:2
hello/perhaps/we/before/not/met/your/name/what/is
my/name/{n}/is/nice to meet you:4
you/where/from/are
I/London/from/am/and you:2
I/right here/from/am/you/the city/like:2
yes/a lot/I like it:2/the food/really:2/very/good/is
you/well/speak:2/since when:2/are you learning:3
only/a few/weeks/for/I/many/mistakes/make:2
hello/shall I help you:5
yes:2/to the station/how/do I go
straight on/go/then/second/side street/from/left/turn
second/side street/from/left/is it far:3
on foot/ten/minutes/or/you/the bus/can take:3
which:2/bus/should I take
twelve/number/right there/it stops:2
great/help/for:2/thank you
hello/what/shall I give/you
tomatoes/how much are:2
forty/rupees/a kilo
half/kilo/please give me
one/try:2/very/sweet/they are
wow/very/good/they are/one/kilo/please make it:2
a bag/do you need
no/I have one:3/thank you
everything/all right/is
sorry:2/I/this/order/not/did:2
oh/sorry:2/you/what/ordered:3
fish/and/I/nuts/and/peanuts/to/allergy/have
of course/I/right away/will change it:3
thank you/any/rush/there isn't:2
until then:2/to drink:3/something/shall I bring
yes/a little/water/please give me
hello/tell me/what/happened
my/throat/in/pain/there is/for this:2/something/is there
since when:2/pain/is there
yesterday/since/and/a little/cough/also/there is
a fever/is there
I/don't/think so
this/day/in a/three/times/take/food/after:2
sorry:2/a little/slowly/again:2/say it`,
ja: `いらっしゃいませ=irasshaimase=welcome/ご注文は=go-chūmon wa=your order?
カフェラテを=kafe rate o=a latte/ください=kudasai=please
店内ですか=tennai desu ka=to have here?/お持ち帰りですか=omochikaeri desu ka=to take away?
店内で=tennai de=to have here/お願いします=onegai shimasu=please
何か=nanika=something/食べ物は=tabemono wa=to eat/いかがですか=ikaga desu ka=would you like?
いいえ=iie=no/それだけで=sore dake de=just that/大丈夫です=daijōbu desu=is fine
四百五十=yonhyaku gojū=450/円です=en desu=yen
カードで=kādo de=by card/払えますか=haraemasu ka=can I pay?
こんにちは=konnichiwa=hello/はじめまして=hajimemashite=first meeting/ですよね=desu yo ne=isn't it?/お名前は=o-namae wa=your name?
{n}=\${n}={n}/です=desu=I'm/よろしくお願いします=yoroshiku onegai shimasu=nice to meet you
どちらから=dochira kara=from where/来ましたか=kimashita ka=did you come?
ロンドンから=Rondon kara=from London/来ました=kimashita=I came/ご出身は=go-shusshin wa=and your home town/どちらですか=dochira desu ka=where is it?
私は=watashi wa=I/ここの=koko no=here/出身です=shusshin desu=am from/この=kono=this/街は=machi wa=city/好きですか=suki desu ka=do you like?
はい=hai=yes/大好きです=daisuki desu=I love it/食べ物が=tabemono ga=the food/本当に=hontō ni=really/おいしいです=oishii desu=is tasty
お上手ですね=o-jōzu desu ne=you're good/長く=nagaku=for long/勉強しているんですか=benkyō shite irun desu ka=have you studied?
いいえ=iie=no/まだ=mada=still just/数週間です=sūshūkan desu=a few weeks/よく=yoku=often/間違えます=machigaemasu=I make mistakes
こんにちは=konnichiwa=hello/何か=nanika=somehow/お手伝いしましょうか=o-tetsudai shimashō ka=shall I help?
はい=hai=yes/お願いします=onegai shimasu=please/駅へは=eki e wa=to the station/どう=dō=how/行けばいいですか=ikeba ii desu ka=should I go?
まっすぐ=massugu=straight on/行って=itte=go/二つ目の=futatsu-me no=the second/角を=kado o=corner/左に=hidari ni=to the left/曲がってください=magatte kudasai=please turn
二つ目を=futatsu-me o=the second/左ですね=hidari desu ne=left, right?/遠いですか=tōi desu ka=is it far?
歩いて=aruite=walking/十分です=juppun desu=ten minutes/バスでも=basu demo=by bus too/行けますよ=ikemasu yo=you can go
どの=dono=which/バスに=basu ni=bus/乗ればいいですか=noreba ii desu ka=should I take?
十二番です=jūni-ban desu=number twelve/すぐそこに=sugu soko ni=right there/止まります=tomarimasu=it stops
助かりました=tasukarimashita=you've helped me/ありがとうございます=arigatō gozaimasu=thank you
おはようございます=ohayō gozaimasu=good morning/何に=nani ni=what/しましょう=shimashō=shall it be?
トマトは=tomato wa=tomatoes/いくらですか=ikura desu ka=how much?
一袋=hito-fukuro=one bag/三百=sanbyaku=300/円です=en desu=yen
一袋=hito-fukuro=one bag/ください=kudasai=please
一つ=hitotsu=one/食べてみて=tabete mite=try/とても=totemo=very/甘いですよ=amai desu yo=sweet
うーん=ūn=mmm/おいしい=oishii=delicious/やっぱり=yappari=actually/二袋=futa-fukuro=two bags/ください=kudasai=please
袋は=fukuro wa=a bag/いりますか=irimasu ka=do you need?
いいえ=iie=no/持っています=motte imasu=I have one/ありがとうございます=arigatō gozaimasu=thank you
いかがですか=ikaga desu ka=how is it?
すみません=sumimasen=sorry/注文したものと=chūmon shita mono to=from what I ordered/違います=chigaimasu=it's different
申し訳ありません=mōshiwake arimasen=I'm very sorry/何を=nani o=what/ご注文でしたか=go-chūmon deshita ka=did you order?
魚です=sakana desu=fish/それと=sore to=and also/ナッツと=nattsu to=nuts and/ピーナッツの=pīnattsu no=peanut/アレルギーが=arerugī ga=allergy/あります=arimasu=I have
かしこまりました=kashikomarimashita=certainly/すぐに=sugu ni=right away/お取り替えします=o-torikae shimasu=I'll change it
ありがとうございます=arigatō gozaimasu=thank you/急がなくて=isoganakute=not rushing/大丈夫です=daijōbu desu=is fine
お待ちの=o-machi no=waiting/間に=aida ni=while/お飲み物を=o-nomimono o=a drink/お持ちしましょうか=o-mochi shimashō ka=shall I bring?
はい=hai=yes/お水を=o-mizu o=water/お願いします=onegai shimasu=please
こんにちは=konnichiwa=hello/どうされましたか=dō saremashita ka=what's wrong?
のどが=nodo ga=throat/痛いです=itai desu=hurts/何か=nanika=some/薬は=kusuri wa=medicine/ありますか=arimasu ka=do you have?
いつから=itsu kara=since when/痛いですか=itai desu ka=does it hurt?
昨日=kinō=yesterday/からです=kara desu=since/せきも=seki mo=a cough too/少し=sukoshi=a little/出ます=demasu=I have
熱は=netsu wa=a fever/ありますか=arimasu ka=do you have?
ないと=nai to=not/思います=omoimasu=I think
これを=kore o=this/一日=ichinichi=a day/三回=sankai=three times/食後に=shokugo ni=after meals/飲んでください=nonde kudasai=please take
すみません=sumimasen=sorry/もう一度=mō ichido=once more/ゆっくり=yukkuri=slowly/言ってください=itte kudasai=please say it`,
zh: `你好=nǐ hǎo=hello/想=xiǎng=would you like/喝=hē=to drink/点什么=diǎn shénme=something
我要=wǒ yào=I'd like/一杯=yì bēi=a cup of/加奶的=jiā nǎi de=with milk/咖啡=kāfēi=coffee/谢谢=xièxie=thank you
在这儿=zài zhèr=here/喝=hē=drink/还是=háishi=or/带走=dàizǒu=take away
在这儿=zài zhèr=here/喝=hē=drink
要=yào=do you want/吃=chī=to eat/点什么=diǎn shénme=something/吗=ma=(question)
不用了=bú yòng le=no need/谢谢=xièxie=thank you/就这些=jiù zhèxiē=just these
一共=yígòng=altogether/二十八=èrshíbā=28/块=kuài=yuan
可以=kěyǐ=can I/用=yòng=use/支付宝=Zhīfùbǎo=Alipay/吗=ma=(question)
你好=nǐ hǎo=hello/我们=wǒmen=we/好像=hǎoxiàng=it seems/没见过=méi jiànguo=haven't met/你叫=nǐ jiào=you're called/什么名字=shénme míngzi=what name
我叫=wǒ jiào=my name is/{n}=\${n}={n}/很高兴=hěn gāoxìng=very happy/认识你=rènshi nǐ=to meet you
你是=nǐ shì=you are/哪里人=nǎlǐ rén=from where
我是=wǒ shì=I'm/伦敦人=Lúndūn rén=from London/你呢=nǐ ne=and you
我是=wǒ shì=I'm/本地人=běndì rén=a local/你喜欢=nǐ xǐhuan=do you like/这个=zhège=this/城市=chéngshì=city/吗=ma=(question)
喜欢=xǐhuan=yes, I like it/特别喜欢=tèbié xǐhuan=I love it/这里的=zhèlǐ de=here/东西=dōngxi=the food/真好吃=zhēn hǎochī=is really tasty
你说得=nǐ shuō de=you speak/很好=hěn hǎo=very well/学了=xué le=have you learned/很久了=hěn jiǔ le=for long/吗=ma=(question)
没有=méiyǒu=no/才=cái=only/几个=jǐ ge=a few/星期=xīngqī=weeks/我=wǒ=I/常常=chángcháng=often/说错=shuōcuò=make mistakes
你好=nǐ hǎo=hello/需要=xūyào=do you need/帮忙=bāngmáng=help/吗=ma=(question)
需要=xūyào=yes, I do/谢谢=xièxie=thank you/去=qù=to go to/火车站=huǒchēzhàn=the train station/怎么走=zěnme zǒu=how do I go
一直往前走=yìzhí wǎng qián zǒu=go straight on/第二个=dì-èr ge=the second/路口=lùkǒu=junction/左转=zuǒ zhuǎn=turn left
第二个=dì-èr ge=the second/路口=lùkǒu=junction/左转=zuǒ zhuǎn=turn left/远=yuǎn=far/吗=ma=(question)
走路=zǒulù=walking/十=shí=ten/分钟=fēnzhōng=minutes/也可以=yě kěyǐ=you can also/坐=zuò=take/公交车=gōngjiāochē=the bus
坐=zuò=do I take/几路=jǐ lù=which number/车=chē=bus
十二=shí'èr=twelve/路=lù=route/公交车站=gōngjiāochēzhàn=the bus stop/就在=jiù zài=is just/那儿=nàr=there
太好了=tài hǎo le=great/谢谢=xièxie=thank you/你的=nǐ de=your/帮助=bāngzhù=help
早上好=zǎoshang hǎo=good morning/要=yào=do you want/点什么=diǎn shénme=something
西红柿=xīhóngshì=tomatoes/多少钱=duōshao qián=how much
六=liù=six/块=kuài=yuan/一=yì=a/斤=jīn=half a kilo
来=lái=give me/一=yì=one/斤=jīn=half a kilo/谢谢=xièxie=thank you
尝=cháng=try/一个=yí ge=one/特别=tèbié=really/甜=tián=sweet
嗯=ǹg=mmm/真好吃=zhēn hǎochī=delicious/那=nà=then/来=lái=give me/两=liǎng=two/斤=jīn=half kilos/吧=ba=(suggestion)
要=yào=do you want/袋子=dàizi=a bag/吗=ma=(question)
不用=bú yòng=no need/我有=wǒ yǒu=I have one/谢谢=xièxie=thank you
菜=cài=the food/还可以=hái kěyǐ=is all right/吗=ma=(question)
不好意思=bù hǎoyìsi=sorry/这=zhè=this/不是=bú shì=isn't/我点的=wǒ diǎn de=what I ordered
哎呀=āiyā=oh no/对不起=duìbuqǐ=I'm sorry/您点的=nín diǎn de=what you ordered/是什么=shì shénme=was what
我点的=wǒ diǎn de=what I ordered/是=shì=was/鱼=yú=fish/还有=háiyǒu=also/我=wǒ=I/对=duì=to/坚果=jiānguǒ=nuts/过敏=guòmǐn=am allergic
好的=hǎo de=OK/马上=mǎshàng=right away/给您=gěi nín=for you/换=huàn=I'll change it
谢谢=xièxie=thank you/不=bù=no/着急=zháojí=rush
等的时候=děng de shíhou=while you wait/给您拿=gěi nín ná=shall I bring you/点=diǎn=some/喝的=hē de=something to drink/吗=ma=(question)
好=hǎo=yes/来点=lái diǎn=bring some/水=shuǐ=water/吧=ba=(suggestion)/谢谢=xièxie=thank you
你好=nǐ hǎo=hello/哪里=nǎlǐ=where/不舒服=bù shūfu=feels bad
我=wǒ=my/嗓子=sǎngzi=throat/疼=téng=hurts/有=yǒu=do you have/什么=shénme=any/药=yào=medicine/吗=ma=(question)
疼了=téng le=has it hurt/多久了=duō jiǔ le=how long
从=cóng=from/昨天=zuótiān=yesterday/开始=kāishǐ=starting/还=hái=also/有点=yǒudiǎn=a bit of/咳嗽=késou=cough
发烧=fāshāo=a fever/吗=ma=(question)
应该=yīnggāi=probably/没有=méiyǒu=not
这个=zhège=this/一天=yì tiān=a day/吃=chī=take/三次=sān cì=three times/饭后=fàn hòu=after meals/吃=chī=take
不好意思=bù hǎoyìsi=sorry/能=néng=can you/慢一点=màn yìdiǎn=more slowly/再说一遍=zài shuō yí biàn=say it again/吗=ma=(question)`,
};
GLOSS.ja = GLOSS.ja.replaceAll('${n}', '{n}'); GLOSS.zh = GLOSS.zh.replaceAll('${n}', '{n}');

// The eight words each situation teaches first, found by meaning in the lines above so you only learn words you'll use.
const TEACH = {
  cafe: [/coffee|latte|cappuccino/, /\bmilk|^no$/, /^please/, /thank/, /\bhere\b/, /away/, /\beat\b/, /card|Alipay/],
  meet: [/^hello|^hi\b/, /^yes/, /^no$/, /^and you|nice to meet|to meet you/, /city/, /food|^eat$|you eat/, /week/, /mistake/],
  way: [/station/, /left/, /straight/, /bus/, /\bfar/, /^ten\b/, /minutes/, /twelve/],
  market: [/tomato/, /^(a )?kilo$|^one bag$|^two$/, /^half|^two bags$/, /how much|cost/, /bag$/, /sweet/, /delicious|^good$/, /good morning|^welcome$|^try/],
  table: [/fish/, /water/, /nut/, /^sorry|I'm sorry/, /drink/, /allerg/, /^this$|^that$/, /right away/],
  chemist: [/throat/, /hurt|^pain|^sore/, /cough/, /fever/, /yesterday/, /^(a |the )?day$/, /^three/, /slow/],
};
const bareWord = s => s.includes('{n}') ? s.replace(/[.,!?;:]+$/, '') : s.replace(/^[\p{P}\p{S}]+|[\p{P}\p{S}]+$/gu, '');
// In Arabic spellings a mark on the end is a sound, the catch in "uh-oh", so it stays.
const soundOf = (lang, s = '') => bareWord(s) + (lang === 'ar' && /\p{L}'[.,!?;:]*$/u.test(s) ? "'" : '');
function chunksOf(l, i) {
  const row = GLOSS[l.id].split('\n')[i], line = l.lines[i];
  if (/^(ja|zh)$/.test(l.id)) return row.split('/').map(x => { const [t, r, en] = x.split('='); return { t, r, en }; });
  const words = s => s.split(/\s+/).reduce((a, w) => { if (/^[\p{P}\p{S}]+$/u.test(w) && a.length) a[a.length - 1] += ' ' + w; else a.push(w); return a; }, []);
  const w = words(line.t), r = line.r ? words(line.r) : []; let at = 0;
  return row.split('/').map(g => { const [, en, n = 1] = g.match(/^(.*?)(?::(\d))?$/), to = at + +n, c = { t: w.slice(at, to).map((x, j, a) => j === a.length - 1 || !j ? x : x).join(' '), r: r.length === w.length ? r.slice(at, to).map(y => soundOf(l.id, y)).join(' ') : '', en }; at = to; c.t = c.t.includes('{n}') ? c.t.replace(/[.,!?;:]+$/, '') : bareWord(c.t); return c; });
}
// Tidy a word for learning on its own: no sentence capital, no Japanese particle, no question mark.
// "The" goes only where the language hasn't got one. "My" always stays, because it's part of the word.
const NO_THE = /^(pl|tr|ja|ko|hi|zh)$/, plainEn = en => en.toLowerCase().replace(/^(a|an|the|my|your) (?!few)(?=\w)/, '');
const tidyEn = (en, lang = 'el') => en.replace(/\?$/, '').replace(NO_THE.test(lang) ? /^(a|an|the) (?!few)(?=\w)/ : /^(a|an) (?!few)(?=\w)/, '').replace('do they cost', 'cost').replace('shall I pack it to take away', 'take away').replace('left, right', 'left');
function tidy(l, c) {
  let { t, r } = c, en = tidyEn(c.en, l.id); t = t.replace(/\s+[\p{P}\p{S}]*$/u, ''); r = r.trim(); const low = l.id !== 'de' || /^(ten|twelve|yes|no|hi|nice)/.test(en);
  if (l.id === 'ja') { const m = r.match(/ (e wa|wa|ga|o|mo)$/) || (en === 'bus' && r.match(/ (ni)$/)); if (m) { r = r.slice(0, m.index); t = t.slice(0, m[1] === 'e wa' ? -2 : -1); en = en.replace(/^to the | too$/g, ''); } if (/fish|minutes|twelve|weeks/.test(en) && / desu$/.test(r)) { r = r.slice(0, -5); t = t.slice(0, -2); } if (r === 'tabemono') en = 'food'; }
  const down = s => s && s[0].toLocaleLowerCase(l.code) + s.slice(1); const own = cardFor(l.id, down(t), en); if (own) return { t: own.t || (low ? down(t) : t), r: own.r || (low ? r.toLowerCase() : r), en: own.en, word: 1, ...(own.note ? { note: own.note } : {}), own: !!own.t };
  return { t: low ? down(t) : t, r: low ? r.toLowerCase() : r, en, word: 1 };
}
function teachWords(l, id, lines, rest) {
  const seen = new Set(), out = [], all = [...[1, 3, 5, 7, 0, 2, 4, 6].map(i => lines[i]), ...rest].flatMap(x => x.c);
  const n = lines.flatMap(x => x.c).length;
  for (const re of TEACH[id]) { const c = all.find((c, i) => { const w = tidy(l, c); return (i < n || !/^this/.test(c.en)) && re.test(c.en.replace(/\?$/, '')) && !seen.has(w.t) && !seen.has(w.en); }); if (c) { const w = tidy(l, c); seen.add(w.t); seen.add(w.en); out.push(w); } }
  return out;
}

// Short answers, cut from the full lines so every word is one the line already explains. Numbers are pieces of that line, one entry for each of the learner's 24 lines.
const CUT_EN = ['A coffee, please.', 'Here, please.', 'No, thank you.', 'By card?', 'I\'m {n}.', 'I\'m from London.', 'Yes, I love it.', 'No, a few weeks.', 'To the station?', 'Is it far?', 'Which bus?', 'Great, thank you.', 'How much?', 'Half a kilo.', 'Mmm, delicious.', 'No, thank you.', '', 'The fish.', 'There\'s no rush.', 'Water, please.', 'My throat hurts.', 'Since yesterday.', 'I don\'t think so.', 'Sorry, more slowly?'];
const CUTS = {
  es: '0 1, 4|2, 3|0, 1|2 3|0 1|0 1 2|0, 1|0, 2 3|4 5|4 5|0 1|0, 1|0|0 1|0, 1 2|0, 4|-|0 1|1 2|2, 3|0 1 2 3|0 1|0 1|0, 3 4',
  cy: '0, 3|0, 1|0|2|0 1|0 1|0, 1|0, 1 2 3|3 4|2 3|0|0, 1|0|0 1|0, 1|0|-|0 1|1 2|1, 2|0 1 2 3|0 1|0 1|0, 5',
  fr: '0, 1 2, 5|0, 1|0, 1|3 4|1 2|0 1 2 3|0, 1|0, 1 2 3|5 6|3 4|2 3|0, 1|3|0 1|0, 1|0, 1|-|0 1|1|1 2, 3|1 2 3 4|0 1|0 1|0, 4 5',
  it: '0 1, 2|0, 1|0, 1|2 3 4|0 1|0 1 2|0, 1 2|0, 2 3|4 5|3 4|0 1|0, 1|0|0 1|0, 1 2|0, 3|-|0 1|1 2|1 2, 3|0 1 2 3|0 1|0|0, 3 4',
  de: '0 1, 4|0 1, 2|0, 1|2 3|0 1 2|0 1 2 3|0, 1|0, 3 4|5 6|3 4 5|0 1|0, 1|0 1 2|0 1 2|0, 1|0, 1|-|0 1|1 2|1 2, 3|0 1 2|0 1|0 1 2|0, 5',
  pt: '0 1, 2|3, 4|0, 1|2 3|0 1|0 1 2|0, 1|0, 3 4|4 5|4 5|0 1|0, 1|0|0 1|0, 1 2|0, 3|-|0 1|1 2|2, 3|0 1 2|0 1|0 1|0, 3 4',
  nl: '0 1, 4|0 1, 2|0, 1|2 3|0 1 2|0 1 2 3|0, 1|0, 2 3|6 7|3 4 5|0 1|0, 1|-|0 1 2|0, 1|0, 4|-|0 1|1 2|2, 3|0 1 2|0 1|0 1|0, 7',
  sv: '0 1, 4|1, 2|0, 1|3 4|0 1|0 1 2 3|0, 1 2 3|0, 2 3|6|2 3 4|0 1|0, 1|-|0 1 2|0, 1 2|0, 1|-|0|1 2 3|2, 3|0 1 2 3 4|0 1|0 1|0, 7',
  pl: '0 2|0 1|0, 1|2|0 1|0 1 2|0, 1|0, 2 3|4 5|3 4|0 1|0, 1|0|0 1|0, 1|0, 1|-|0|1 2|2 3 1|0 1 2|0 1|0 1|0, 3 4',
  tr: '1 2, 3|0|0, 1|0|0 1|0|0, 1 2|0, 2 3|2|3|0 1|0, 3|1|0 1|0, 1 2|0, 2|-|0|1|2, 3|0 1|0 1|0|0, 1 2',
  ja: '0 1|0 1|0, 2|0|0 1|0 1|0, 1|0, 2|2|2|0 1|1|1|0 1|0, 1|0, 2|-|0|1 2|1 2|0 1|0 1|0 1|0, 2',
  zh: '1 3, 4|0 1|0, 1|1 2|0 1|0 1|0, 1|0, 2 3|3|3 4|1 2|0, 1|1|1 2|0, 1|0, 2|-|2|1 2|1 2, 4|0 1 2|0 1 2|0 1|0, 2',
  ko: '0 3|0|0, 1|-|0 1 2|0 1|0, 1 2|-|2 3 4|2|0 1 2|0, 2|1|0 1 2|0, 1|0, 2|-|0|1|1 3|0 1|0|0 1|0, 1 3',
  ar: '0, 2|0, 1|0, 1|2|0 1|0 1 2|0, 1|0, 1 2 3|3|2 3|1 2|0, 1|1|0 1|0, 1|0, 3|-|0|1 2|2, 3|0 1|0 1|0|0, 4',
  hi: '0 3 4|0, 1|0, 1|1 2|0 1 2 3|0 1 2 3|0, 1 2|1 2 3|1|4|0 1|0, 3|1|0 1|0, 1 2|0, 2|-|0|1 2 3|2 3|0 1 2 3 4|0 1|0 1 2|0, 2',
};
const CUT_ALSO = { it0: 'A cappuccino, please.', pt0: 'A milky coffee, please.', ja0: 'A latte, please.', ko4: 'My name\'s {n}.', cy15: 'No thanks.', ja13: 'One bag, please.', ja11: 'Thank you.', hi7: 'A few weeks.', nl8: 'The station?', ko0: 'A milky coffee, please.', ko8: 'How do I get to the station?', ko13: '500 grams, please.', ko23: 'Sorry, say it slowly, please.', pl19: 'Some water, please.', it19: 'Some water, please.', pl6: 'Yes, very much.', de6: 'Yes, totally.', nl6: 'Yes, it\'s great.' };
function shortsOf(l, i, rows) {
  const tight = /^(ja|zh)$/.test(l.id), q = { ar: '؟', ja: '？', zh: '？', fr: ' ?', el: ';' }[l.id] || '?', dot = { ja: '。', zh: '。', hi: '।' }[l.id] || '.', com = { ar: '، ', ja: '、', zh: '，' }[l.id] || ', ', up = s => s && s[0].toLocaleUpperCase(l.code) + s.slice(1);
  return CUTS[l.id].split('|').slice(i * 4, i * 4 + 4).map((cut, j) => {
    if (CUT_OWN[l.id + (i * 4 + j)]) return { j, ...cutRow(l, CUT_OWN[l.id + (i * 4 + j)]) }; if (cut === '-') return null; const n = i * 4 + j, en = CUT_ALSO[l.id + n] || CUT_EN[n], ask = en.endsWith('?'), c = [], out = { t: '', r: '' };
    cut.split(' ').forEach((x, k, a) => { const p = rows[j * 2 + 1].c[parseInt(x)], last = k === a.length - 1, cm = x.endsWith(','); c.push(p); out.t += p.t.trim() + (last ? '' : cm ? com : tight ? '' : ' '); out.r += (p.r || '').trim() + (last ? '' : cm ? ', ' : ' '); });
    let t = up(out.t).replace(/\bun po d/i, m => m[0] + 'n po\' d') + (ask ? q : dot); if (ask && l.id === 'es') t = t.includes(', ') ? t.replace(/, (.)/, ', ¿$1') : '¿' + t; return { j, t, r: c.some(p => p.r) ? up(out.r) : '', en, c };
  }).filter(Boolean);
}

// Small pictures, matched on the meaning. Words with no honest picture just show their meaning.
const K = '#2b1a10', P = d => `<path d="${d}"/>`, F = (d, f) => `<path d="${d}" fill="${f}"/>`, NUM = n => `<rect x="8" y="12" width="48" height="40" rx="4" fill="#ffcf33"/><text x="32" y="42" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="900" font-size="28" fill="${K}" stroke="none">${n}</text>`;
const CUP = F('M12 24h34v18q0 12 -12 12H24q-12 0 -12 -12z', '#fff') + P('M46 28q12 0 12 9t-12 9');
const CLOCK = '<circle cx="32" cy="32" r="24" fill="#fff"/>' + P('M32 16v16l11 7'), HEAD = hair => F('M14 60q0 -18 18 -18t18 18z', '#23b5a6') + '<circle cx="32" cy="27" r="15" fill="#ffd0ae"/>' + hair + P('M27 28v.5M37 28v.5M28 34q4 3 8 0');
const PICS = [
  [/don't|glad|here you are|can't|won't|isn't/, ''],
  [/half an hour|how long|what time|how often|^at (nine|six)|^when$/, CLOCK], [/evening/, F('M42 8a25 25 0 1 0 14 34A22 22 0 0 1 42 8z', '#ffcf33')], [/morning$/, null],
  [/cheese pie/, F('M6 48L32 12l26 36z', '#ffcf33') + P('M20 40l6 -8M31 42l6 -8M42 42l4 -6')], [/^cheeses?$/, F('M6 34L46 12q12 6 12 22v18H6z', '#ffcf33') + P('M6 34h52M20 43v.5M36 44v.5M47 41v.5')],
  [/^bread/, F('M10 28q-8 -14 10 -16h24q18 2 10 16v26H10z', '#d59a5a') + P('M22 20l6 8M34 20l6 8')], [/^table|^a table/, F('M6 22h52v8H6z', '#d59a5a') + P('M14 30v26M50 30v26')],
  [/^sea$|the sea/, F('M4 24q7 -8 14 0t14 0 14 0 14 0v32H4z', '#7db7f0') + P('M12 40q5 -5 10 0t10 0 10 0')], [/^boat/, F('M6 38h52l-8 16H14z', '#f04e32') + F('M32 8v26H12z', '#fff') + P('M32 8v30')],
  [/^port$/, P('M32 16v40M20 26h24M10 40q4 16 22 16t22 -16') + '<circle cx="32" cy="11" r="6" fill="#ffcf33"/>'],
  [/^(your )?wallet|^change$|small change/, '<circle cx="24" cy="36" r="16" fill="#ffcf33"/><circle cx="42" cy="26" r="14" fill="#ffd9b8"/>' + P('M42 20v12')], [/^bill$/, F('M14 6h36v50l-6 -5 -6 5 -6 -5 -6 5 -6 -5 -6 5z', '#fff') + P('M22 18h20M22 28h20M32 38h10')],
  [/^menu/, F('M12 8h40v48H12z', '#fff') + P('M20 20h24M20 30h24M20 40h14')], [/tickets?$/, F('M6 18h52v9a5 5 0 0 0 0 10v9H6v-9a5 5 0 0 0 0 -10z', '#ffcf33') + P('M40 18v28')],
  [/^wine/, F('M18 8h28q2 24 -14 26 -16 -2 -14 -26z', '#fff') + F('M18 20h28q-2 13 -14 14 -12 -1 -14 -14z', '#b92f56') + P('M32 34v20M20 56h24')], [/^beers?/, F('M12 20h30v36H12z', '#ffcf33') + F('M10 14q6 -8 16 -4 12 -6 18 6v8H10z', '#fff') + P('M42 28h10v18H42')],
  [/^glasses/, F('M10 14h18l-3 40H13z', '#fff') + F('M36 14h18l-3 40H39z', '#fff')], [/^ice/, F('M12 20l20 -10 20 10v24L32 54 12 44z', '#cfe6fb') + P('M12 20l20 10 20 -10M32 30v24')], [/^bottle/, F('M26 6h12v12q8 4 8 14v26H18V32q0 -10 8 -14z', '#7db7f0') + F('M18 36h28v12H18z', '#fff')],
  [/^salad/, F('M6 32h52q-2 24 -26 24T6 32z', '#fff') + '<circle cx="22" cy="24" r="9" fill="#f04e32"/><circle cx="42" cy="23" r="10" fill="#2fa866"/>' + P('M6 32h52')], [/^eggs/, F('M32 8q18 20 18 32a18 18 0 0 1 -36 0q0 -12 18 -32z', '#fff4de')],
  [/^chicken|^meat/, F('M24 12q22 -8 30 12 2 18 -20 18l-8 8q-6 -4 -8 -10 -8 -20 6 -28z', '#d59a5a') + P('M22 46L10 56M10 50v6h6')], [/^onion/, F('M32 14q22 8 20 26 -4 16 -20 16T12 40q-2 -18 20 -26z', '#e3a6c9') + P('M32 14V4M32 16q-10 20 0 38M32 16q10 20 0 38')], [/^dessert/, F('M10 34h44l-6 22H16z', '#f2799f') + F('M10 34q4 -20 22 -20t22 20z', '#fff') + '<circle cx="32" cy="11" r="5" fill="#f04e32"/>'],
  [/^car$|^a car/, F('M6 34l8 -14h28l12 14v16H6z', '#ffcf33') + F('M17 24h10v10H12zM31 24h9l7 10H31z', '#fff') + `<circle cx="18" cy="50" r="7" fill="${K}"/><circle cx="44" cy="50" r="7" fill="${K}"/>`], [/^petrol|^unleaded|fill it/, F('M12 10h26v46H12z', '#f04e32') + F('M17 16h16v12H17z', '#fff') + P('M38 26h8v20q6 4 8 -2V22l-8 -8')], [/^tyres/, `<circle cx="32" cy="32" r="24" fill="${K}"/><circle cx="32" cy="32" r="11" fill="#fff"/>`],
  [/^key$/, '<circle cx="20" cy="24" r="13" fill="#ffcf33"/><circle cx="20" cy="24" r="4" fill="#fff"/>' + P('M30 33l24 23M46 48l6 -6')], [/^room$/, F('M6 30h52v18H6z', '#23b5a6') + F('M10 22h16v10H10z', '#fff') + P('M6 14v42M58 30v26')], [/^nights/, F('M42 8a25 25 0 1 0 14 34A22 22 0 0 1 42 8z', '#ffcf33')], [/^lift$/, F('M12 6h40v52H12z', '#9aa2b4') + P('M32 6v52M22 28l-4 5h8zM42 34l-4 -5h8z')],
  [/^door/, F('M16 6h32v52H16z', '#d59a5a') + P('M40 32v2')], [/^pillow/, F('M8 18q24 6 48 0 -4 14 0 28 -24 -6 -48 0 4 -14 0 -28z', '#fff')], [/^towels/, F('M12 14h40v14H12z', '#7db7f0') + F('M12 28h40v14H12z', '#fff') + F('M12 42h40v14H12z', '#ff8a5c')], [/^password/, F('M12 28h40v28H12z', '#ffcf33') + P('M20 28V18q0 -10 12 -10t12 10v10M32 38v8')], [/^pool/, F('M4 34q7 -8 14 0t14 0 14 0 14 0v22H4z', '#7db7f0') + P('M22 32V12q0 -5 6 -5M42 32V12q0 -5 6 -5M22 20h20')],
  [/^sun$|^warm$|^heat$/, '<circle cx="32" cy="32" r="13" fill="#ffcf33"/>' + P('M32 6v7M32 51v7M6 32h7M51 32h7M14 14l5 5M45 45l5 5M50 14l-5 5M19 45l-5 5')], [/raining/, F('M16 34q-10 -2 -8 -11 3 -8 11 -6 4 -11 16 -9 9 1 10 11 11 0 11 8 -1 7 -9 7z', '#fff') + P('M20 42l-4 10M33 42l-4 10M46 42l-4 10')], [/^hat/, F('M4 44q28 14 56 0 -6 -6 -14 -7 0 -21 -14 -21T18 37q-8 1 -14 7z', '#ffcf33')], [/^umbrella/, F('M6 32a26 24 0 0 1 52 0z', '#f04e32') + P('M32 8v44q0 6 -7 5')], [/^sunbeds/, F('M6 38l12 -18 6 4 -8 14h42v8H6z', '#ff8a5c') + P('M14 46v10M50 46v10')], [/^beach/, F('M4 44q28 -14 56 0v14H4z', '#ffd98a') + F('M14 30a18 16 0 0 1 36 0z', '#f04e32') + P('M32 14v32')],
  [/^house/, F('M8 32L32 10l24 22v26H8z', '#ff8a5c') + F('M26 38h12v20H26z', '#fff')], [/^mobile|^phone/, F('M18 4h28v56H18z', '#2f56e0') + F('M22 12h20v36H22z', '#fff') + P('M32 54v.5')], [/^train/, F('M14 12q0 -6 18 -6t18 6v32q0 6 -6 6H20q-6 0 -6 -6z', '#23b5a6') + F('M20 16h24v14H20z', '#fff') + P('M22 40v.5M42 40v.5M20 50l-6 8M44 50l6 8')], [/^road/, F('M22 6h20l14 52H8z', '#9aa2b4') + P('M32 12v8M32 28v8M32 44v8')],
  [/^shirt/, F('M20 8l12 8 12 -8 16 12 -7 11 -7 -4v29H18V27l-7 4 -7 -11z', '#2f56e0')], [/^present/, F('M8 26h48v32H8z', '#f04e32') + F('M27 26h10v32H27z', '#ffcf33') + P('M32 26q-16 -4 -10 -14 8 -4 10 14 2 -18 10 -14 6 10 -10 14')], [/^medicines/, F('M12 40L40 12q8 -4 12 2t-2 12L24 52q-8 4 -12 -2t0 -10z', '#fff') + F('M26 26l14 -14q8 -4 12 2t-2 12L38 38z', '#f04e32')], [/^school/, F('M6 30h52v28H6z', '#ffcf33') + F('M18 30l14 -18 14 18z', '#f04e32') + F('M27 42h10v16H27z', '#fff') + P('M32 12V4h8')],
  [/^brother|^boy/, HEAD(F('M16 24q0 -16 16 -16t16 16q-16 -8 -32 0z', '#7a4a2a'))], [/^sister|^girl/, HEAD(F('M15 40q-6 -32 17 -32t17 32q-6 -4 -5 -16 -12 0 -20 -6 -2 14 -9 22z', '#7a4a2a'))], [/^square/, null], [/^battery/, F('M8 18h44v28H8z', '#2fa866') + F('M52 26h6v12h-6z', K) + P('M30 24v16M22 32h16')], [/^photo/, F('M6 18h14l5 -8h14l5 8h14v36H6z', '#9aa2b4') + '<circle cx="32" cy="35" r="11" fill="#fff"/>'],
  [/coffee/, CUP + F('M12 24h34v6H12z', '#7a4a2a') + P('M24 17q-5 -6 0 -11M34 17q-5 -6 0 -11')],
  [/milk/, F('M20 20l5 -12h14l5 12v36H20z', '#fff') + F('M20 34h24v14H20z', '#7db7f0') + P('M20 20h24')],
  [/water/, F('M16 10h32l-4 46H20z', '#fff') + F('M18 26h28l-3 28H21z', '#7db7f0')],
  [/away/, F('M18 20h28l-4 36H22z', '#ffd9b8') + F('M15 12h34v8H15z', '#fff') + F('M19 32h26l-2 12H21z', '#23b5a6')],
  [/drink here|\bhere\b/, F('M32 58C18 42 14 34 14 25a18 18 0 0 1 36 0c0 9 -4 17 -18 33z', '#f04e32') + '<circle cx="32" cy="25" r="7" fill="#fff"/>'],
  [/card/, F('M6 16h52v34H6z', '#2f56e0') + F('M6 23h52v8H6z', K) + F('M12 38h14v6H12z', '#ffcf33')],
  [/food|\beat\b/, '<circle cx="32" cy="32" r="17" fill="#fff"/><circle cx="32" cy="32" r="9" fill="#ff8a5c"/>' + P('M7 10v14q0 5 4 5v27M15 10v14q0 5 -4 5M11 10v12M56 56V10q-7 4 -7 18h7')],
  [/^yes/, F('M8 34l10 -10 10 10L48 12l9 9L28 52z', '#2fa866')], [/^no$/, F('M14 22l8 -8 10 10 10 -10 8 8 -10 10 10 10 -8 8 -10 -10 -10 10 -8 -8 10 -10z', '#f04e32')],
  [/^hello|^hi\b/, F('M6 12h52v32H30L18 56V44H6z', '#fff') + P('M22 26v.5M42 26v.5M23 33q9 8 18 0')],
  [/city/, F('M6 56V28h14V14h18v20h20v22z', '#7db7f0') + P('M12 36h2M12 44h2M26 22h4M26 30h4M26 38h4M46 42h4M46 49h4')],
  [/week|yesterday|\bday\b/, F('M9 14h46v42H9z', '#fff') + F('M9 14h46v11H9z', '#f04e32') + P('M20 8v10M44 8v10M18 34h5M30 34h5M42 34h5M18 45h5M30 45h5')],
  [/station/, F('M14 12q0 -6 18 -6t18 6v32q0 6 -6 6H20q-6 0 -6 -6z', '#23b5a6') + F('M20 16h24v14H20z', '#fff') + P('M22 40v.5M42 40v.5M20 50l-6 8M44 50l6 8')],
  [/\bbus\b/, F('M6 14h48q4 0 4 5v29H6z', '#f04e32') + F('M12 20h12v12H12zM28 20h12v12H28zM44 20h14v12H44z', '#fff') + `<circle cx="19" cy="49" r="6" fill="${K}"/><circle cx="46" cy="49" r="6" fill="${K}"/>`],
  [/left/, F('M6 32L28 12v12h28v16H28v12z', '#ffcf33')], [/straight/, F('M32 6l20 22H40v30H24V28H12z', '#ffcf33')],
  [/^ten\b/, NUM(10)], [/twelve/, NUM(12)], [/^three/, NUM(3)], [/minutes/, '<circle cx="32" cy="34" r="22" fill="#fff"/>' + P('M32 20v14l9 6M26 7h12')],
  [/tomato/, '<circle cx="32" cy="36" r="21" fill="#f04e32"/>' + F('M32 22c-6 -8 -12 -6 -16 -3 6 1 8 5 16 6 8 -1 10 -5 16 -6 -4 -3 -10 -5 -16 3z', '#2fa866') + P('M32 20V9')],
  [/^half/, F('M32 10a22 22 0 0 1 0 44z', '#ffcf33') + '<circle cx="32" cy="32" r="22" fill="none"/>' + P('M32 10v44')], [/kilo/, F('M18 24h28l9 32H9z', '#9aa2b4') + '<circle cx="32" cy="16" r="8" fill="none"/><text x="32" y="48" text-anchor="middle" font-family="Gabarito,sans-serif" font-weight="900" font-size="16" fill="#2b1a10" stroke="none">1kg</text>'],
  [/how much|cost/, F('M8 30L30 8h24v24L32 54z', '#ffcf33') + '<circle cx="45" cy="18" r="4" fill="#fff"/>' + P('M25 33l9 9M32 26l9 9')], [/bag/, F('M12 24h40l4 34H8z', '#ff8a5c') + P('M22 30V18q0 -9 10 -9t10 9v12')],
  [/good morning/, '<path d="M14 44a18 18 0 0 1 36 0z" fill="#ffcf33"/>' + P('M4 44h56M32 10v8M12 20l5 5M52 20l-5 5M14 54h36')], [/fish/, F('M6 32q20 -22 38 -2l14 -10v26L44 36Q26 54 6 32z', '#7db7f0') + P('M18 29v.5')],
  [/nut/, F('M32 10c-14 0 -10 13 -13 22s0 24 13 24 16 -15 13 -24S46 10 32 10z', '#d59a5a') + P('M27 22v.5M37 24v.5M32 32v.5M27 42v.5M38 43v.5')],
  [/throat/, F('M20 6h24v20l12 14v18H8V40l12 -14z', '#ffd0ae') + F('M27 30h10v18H27z', '#f04e32')], [/fever/, F('M26 8h12v28a13 13 0 1 1 -12 0z', '#fff') + '<circle cx="32" cy="47" r="8" fill="#f04e32"/>' + P('M32 20v24')],
  [/slow/, F('M4 52h42q12 0 12 -14v-6h-8v10H40z', '#ffd9b8') + '<circle cx="26" cy="36" r="17" fill="#ff8a5c"/>' + P('M26 36q5 -5 -1 -8t-9 5 5 13 16 -3M52 32l-3 -8M57 32l3 -8')],
];
const pic = e0 => { const en = plainEn(e0), p = PICS.find(([re]) => re.test(en)); return p?.[1] ? `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="${K}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${p[1]}</svg>` : ''; };
