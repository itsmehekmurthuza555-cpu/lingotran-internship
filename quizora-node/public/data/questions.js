// English questions for Quizora
// ===== 1. QUESTIONS =====
// Every player group has 3 levels, and every level has 4 SETS of 10 questions.
// Each game uses the next set, so friends playing one after another get new questions.
//
// Each question is a list: [question, RIGHT answer, wrong, wrong, wrong]
// If the question is just one word (like 'brave'), the game asks: What does "brave" mean?
const QUESTIONS = {
  kids: {
    easy: [
      [ // set 1
        ['big','Large','Tiny','Slow','Cold'],
        ['happy','Glad','Sad','Angry','Sleepy'],
        ['fast','Quick','Slow','Heavy','Quiet'],
        ['shut','Close','Open','Jump','Eat'],
        ['begin','Start','Stop','End','Lose'],
        ['What is the opposite of "hot"?','Cold','Warm','Big','Red'],
        ['What is the opposite of "up"?','Down','Over','Top','High'],
        ['A baby cat is called a...','Kitten','Puppy','Calf','Cub'],
        ['Which one is a fruit?','Mango','Carrot','Onion','Potato'],
        ['jump','Leap','Sit','Sleep','Cry']
      ],
      [ // set 2
        ['small','Little','Huge','Loud','Fast'],
        ['sad','Unhappy','Glad','Funny','Brave'],
        ['talk','Speak','Sleep','Run','Hide'],
        ['What is the opposite of "day"?','Night','Morning','Sun','Week'],
        ['A baby dog is called a...','Puppy','Kitten','Lamb','Chick'],
        ['laugh','Giggle','Cry','Shout','Sleep'],
        ['Which one is a colour?','Blue','Chair','Apple','Dog'],
        ['What is the opposite of "wet"?','Dry','Cold','Soft','Dirty'],
        ['look','See','Hear','Eat','Smell'],
        ['Which animal says "moo"?','Cow','Dog','Cat','Duck']
      ],
      [ // set 3
        ['tiny','Very small','Very big','Very tall','Very loud'],
        ['shout','Yell','Whisper','Sleep','Walk'],
        ['What is the opposite of "full"?','Empty','Heavy','Big','Round'],
        ['A baby sheep is called a...','Lamb','Calf','Foal','Cub'],
        ['Which one is a vegetable?','Carrot','Banana','Grape','Mango'],
        ['glad','Happy','Sad','Tired','Angry'],
        ['What is the opposite of "old"?','New','Tall','Slow','Hard'],
        ['finish','End','Start','Play','Draw'],
        ['We use our ears to...','Hear','See','Smell','Taste'],
        ['Which one can fly?','Bird','Fish','Cow','Dog']
      ],
      [ // set 4
        ['smile','Happy face','Sad face','Angry face','Sleepy face'],
        ['What is the opposite of "in"?','Out','On','Up','At'],
        ['A baby cow is called a...','Calf','Lamb','Kitten','Chick'],
        ['Which one is a shape?','Circle','Table','Orange','River'],
        ['near','Close by','Far away','Above','Behind'],
        ['What is the opposite of "early"?','Late','Soon','First','Fast'],
        ['Which one do we drink?','Milk','Bread','Rice','Egg'],
        ['sleepy','Tired','Hungry','Happy','Loud'],
        ['A home for bees is a...','Hive','Nest','Den','Burrow'],
        ['What is the opposite of "clean"?','Dirty','Shiny','Wet','New']
      ]
    ],
    medium: [
      [ // set 1
        ['brave','Not afraid','Very tired','Very hungry','Not kind'],
        ['giant','Very big','Very small','Very old','Very loud'],
        ['whisper','Speak very softly','Shout loudly','Sing a song','Laugh a lot'],
        ['gentle','Soft and kind','Rough','Loud','Angry'],
        ['What is the opposite of "noisy"?','Quiet','Loud','Busy','Happy'],
        ['A place where you borrow books is a...','Library','Kitchen','Garage','Hospital'],
        ['tidy','Neat and clean','Messy','Broken','Wet'],
        ['shiver','Shake from cold','Run fast','Smile','Sleep'],
        ['A person who flies a plane is a...','Pilot','Driver','Sailor','Farmer'],
        ['enormous','Very large','Very thin','Very short','Very cold']
      ],
      [ // set 2
        ['silly','Funny and foolish','Very smart','Very angry','Very quiet'],
        ['scared','Afraid','Brave','Happy','Proud'],
        ['A doctor for animals is a...','Vet','Chef','Pilot','Builder'],
        ['What is the opposite of "rough"?','Smooth','Hard','Sharp','Bumpy'],
        ['damp','A little wet','Very dry','Very hot','Very soft'],
        ['grin','A big smile','A loud cry','A small jump','A long nap'],
        ['huge','Very big','Very tiny','Very old','Very slow'],
        ['What is the opposite of "remember"?','Forget','Learn','Think','Know'],
        ['A group of fish swimming together is a...','School','Herd','Flock','Pack'],
        ['stroll','Walk slowly','Run fast','Jump high','Sit down']
      ],
      [ // set 3
        ['nibble','Take small bites','Swallow whole','Drink fast','Spit out'],
        ['clever','Smart','Silly','Lazy','Slow'],
        ['What is the opposite of "arrive"?','Leave','Come','Stay','Enter'],
        ['A person who bakes bread is a...','Baker','Tailor','Farmer','Doctor'],
        ['chilly','Cold','Hot','Sunny','Dry'],
        ['sparkle','Shine brightly','Turn dark','Break apart','Fall down'],
        ['A baby frog is called a...','Tadpole','Cub','Chick','Foal'],
        ['What is the opposite of "true"?','False','Real','Right','Sure'],
        ['grumpy','In a bad mood','Very cheerful','Very sleepy','Very hungry'],
        ['dash','Run quickly','Walk slowly','Crawl','Stand still']
      ],
      [ // set 4
        ['wobble','Shake from side to side','Stay still','Fly high','Sink down'],
        ['polite','Having good manners','Rude','Lazy','Noisy'],
        ['What is the opposite of "shallow"?','Deep','Wide','Flat','Long'],
        ['A place where wild animals live for people to visit is a...','Zoo','Farm','Park','Shop'],
        ['soggy','Very wet and soft','Very dry','Very hard','Very hot'],
        ['gigantic','Extremely big','Very small','Very fast','Very thin'],
        ['A person who writes books is an...','Author','Actor','Artist','Athlete'],
        ['What is the opposite of "asleep"?','Awake','Tired','Lying','Dreaming'],
        ['hurry','Move quickly','Wait','Rest','Stop'],
        ['cozy','Warm and comfortable','Cold and wet','Loud and busy','Dark and scary']
      ]
    ],
    hard: [
      [ // set 1
        ['curious','Wanting to know more','Very sleepy','Very angry','Not hungry'],
        ['fragile','Easily broken','Very strong','Very heavy','Very bright'],
        ['exhausted','Very tired','Very excited','Very full','Very clean'],
        ['delicious','Very tasty','Very ugly','Very far','Very loud'],
        ['When birds "migrate", they...','Move to another place','Build a nest','Lay eggs','Sing songs'],
        ['What is the opposite of "ancient"?','Modern','Old','Broken','Huge'],
        ['invisible','Cannot be seen','Very bright','Very loud','Very small'],
        ['A "nocturnal" animal is...','Active at night','Living in water','Eating only plants','Having wings'],
        ['observe','Watch carefully','Throw away','Run quickly','Forget'],
        ['Which word means "to fix"?','Repair','Break','Lose','Hide']
      ],
      [ // set 2
        ['timid','Shy and nervous','Very bold','Very loud','Very rude'],
        ['astonished','Very surprised','Very bored','Very sleepy','Very angry'],
        ['What is the opposite of "generous"?','Selfish','Kind','Giving','Friendly'],
        ['furious','Very angry','Very calm','Very happy','Very shy'],
        ['A "herbivore" is an animal that eats...','Only plants','Only meat','Plants and meat','Only fish'],
        ['transparent','See-through','Very dark','Very heavy','Very rough'],
        ['predict','Say what will happen','Forget the past','Draw a picture','Count numbers'],
        ['fierce','Wild and scary','Gentle','Sleepy','Tiny'],
        ['What is the opposite of "permanent"?','Temporary','Forever','Strong','Fixed'],
        ['vanish','Disappear','Appear','Grow','Shout']
      ],
      [ // set 3
        ['cautious','Careful','Careless','Fast','Noisy'],
        ['magnificent','Very beautiful','Very ugly','Very small','Very plain'],
        ['A "carnivore" is an animal that eats...','Meat','Only plants','Only fruit','Only seeds'],
        ['hibernate','Sleep through winter','Fly south','Hunt at night','Swim upstream'],
        ['What is the opposite of "include"?','Exclude','Add','Join','Keep'],
        ['examine','Look at closely','Ignore','Throw','Hide'],
        ['weary','Very tired','Very lively','Very rich','Very young'],
        ['gleaming','Shining brightly','Very dull','Very dirty','Very wet'],
        ['abundant','More than enough','Very little','None at all','Broken'],
        ['A word that means the same as another word is a...','Synonym','Antonym','Verb','Noun']
      ],
      [ // set 4
        ['peculiar','Strange','Normal','Pretty','Happy'],
        ['A word that means the opposite of another word is an...','Antonym','Synonym','Adjective','Pronoun'],
        ['evaporate','Turn into vapour','Freeze solid','Melt down','Grow bigger'],
        ['ferocious','Very fierce','Very gentle','Very slow','Very shy'],
        ['What is the opposite of "maximum"?','Minimum','Most','Middle','Total'],
        ['dazzling','Extremely bright','Very dim','Very quiet','Very soft'],
        ['compassion','Caring for others','Being selfish','Feeling bored','Being lazy'],
        ['What comes out of an erupting volcano?','Lava','Snow','Sand','Ice'],
        ['triumph','A great win','A big loss','A short rest','A long walk'],
        ['inquire','Ask','Answer','Forget','Hide']
      ]
    ]
  },

  teens: {
    easy: [
      [ // set 1
        ['ancient','Very old','Very new','Very fast','Very rich'],
        ['reluctant','Unwilling','Eager','Angry','Lucky'],
        ['generous','Happy to give','Selfish','Shy','Rude'],
        ['rapid','Very quick','Very slow','Very loud','Very calm'],
        ['What is the opposite of "victory"?','Defeat','Win','Prize','Success'],
        ['obvious','Easy to see or understand','Hidden','Strange','Difficult'],
        ['fatigue','Tiredness','Hunger','Joy','Anger'],
        ['scarce','In short supply','Plentiful','Expensive','Dangerous'],
        ['assist','Help','Stop','Ignore','Copy'],
        ['vacant','Empty','Full','Noisy','Broken']
      ],
      [ // set 2
        ['humble','Not proud','Very proud','Very rude','Very rich'],
        ['hostile','Unfriendly','Friendly','Shy','Calm'],
        ['What is the opposite of "ascend"?','Descend','Climb','Rise','Float'],
        ['brief','Short','Long','Loud','Slow'],
        ['conceal','Hide','Show','Break','Find'],
        ['vivid','Bright and clear','Dull and faded','Very small','Very old'],
        ['What is the opposite of "majority"?','Minority','Most','Total','Group'],
        ['anxious','Worried','Relaxed','Bored','Sleepy'],
        ['frequent','Happening often','Rare','Never','Once'],
        ['purchase','Buy','Sell','Lend','Borrow']
      ],
      [ // set 3
        ['accurate','Correct','Wrong','Rough','Late'],
        ['What is the opposite of "artificial"?','Natural','Fake','Plastic','Modern'],
        ['tremendous','Very great','Very small','Very weak','Very plain'],
        ['discard','Throw away','Keep','Collect','Repair'],
        ['courteous','Polite','Rude','Shy','Loud'],
        ['ignite','Set on fire','Put out','Freeze','Clean'],
        ['What is the opposite of "expensive"?','Cheap','Costly','Rich','Rare'],
        ['gloomy','Dark and sad','Bright and cheerful','Busy','Noisy'],
        ['abandon','Leave behind','Hold on to','Build','Protect'],
        ['sincere','Honest and genuine','Fake','Rude','Lazy']
      ],
      [ // set 4
        ['ally','A friend or supporter','An enemy','A stranger','A teacher'],
        ['What is the opposite of "rigid"?','Flexible','Stiff','Hard','Strong'],
        ['tranquil','Calm and peaceful','Noisy','Busy','Angry'],
        ['eager','Keen and excited','Unwilling','Bored','Tired'],
        ['drowsy','Sleepy','Alert','Angry','Hungry'],
        ['What is the opposite of "import"?','Export','Bring in','Trade','Buy'],
        ['hazard','A danger','A prize','A rule','A game'],
        ['negligent','Careless','Careful','Clever','Kind'],
        ['obstacle','Something in the way','A shortcut','A reward','A helper'],
        ['What is a "biography"?','A life story of a person','A science book','A poem','A map']
      ]
    ],
    medium: [
      [ // set 1
        ['meticulous','Very careful with details','Careless','Very quick','Lazy'],
        ['ambiguous','Having more than one meaning','Very clear','Very loud','Very old'],
        ['resilient','Able to recover quickly','Easily broken','Always late','Very shy'],
        ['candid','Honest and direct','Secretive','Sweet','Polite'],
        ['procrastinate','Delay doing something','Finish early','Plan carefully','Work hard'],
        ['diligent','Hardworking','Lazy','Forgetful','Noisy'],
        ['What is the opposite of "optimistic"?','Pessimistic','Hopeful','Cheerful','Positive'],
        ['inevitable','Certain to happen','Impossible','Unlikely','Unknown'],
        ['eloquent','Speaking clearly and well','Rude','Silent','Confused'],
        ['What is a "hypothesis"?','An idea to be tested','A proven fact','A short story','A maths answer']
      ],
      [ // set 2
        ['arrogant','Too proud of oneself','Humble','Kind','Shy'],
        ['What is the opposite of "reluctant"?','Willing','Unwilling','Slow','Sad'],
        ['versatile','Able to do many things','Good at one thing only','Very slow','Very old'],
        ['skeptical','Not easily convinced','Very trusting','Very happy','Very rude'],
        ['trivial','Not important','Very serious','Very big','Very rare'],
        ['advocate','Publicly support','Strongly oppose','Ignore','Forget'],
        ['vulnerable','Easily hurt','Very strong','Very safe','Very fast'],
        ['What is a "metaphor"?','Describing something as something else','A rhyming poem','A type of verb','A long story'],
        ['coherent','Clear and logical','Confusing','Very loud','Very short'],
        ['innovative','New and creative','Old-fashioned','Boring','Copied']
      ],
      [ // set 3
        ['What is the opposite of "conceal"?','Reveal','Hide','Cover','Bury'],
        ['nostalgia','Missing the past','Fear of the future','Love of travel','Dislike of change'],
        ['impartial','Fair and not taking sides','Biased','Angry','Lazy'],
        ['persevere','Keep trying','Give up','Rest','Complain'],
        ['dilemma','A hard choice','An easy answer','A big party','A short trip'],
        ['frugal','Careful with money','Wasteful','Rich','Generous'],
        ['What is an "idiom"?','A phrase with a special meaning','A type of noun','A spelling mistake','A short poem'],
        ['exaggerate','Make something seem bigger','Tell the exact truth','Make smaller','Stay quiet'],
        ['spontaneous','Done without planning','Carefully planned','Very slow','Repeated'],
        ['contradict','Say the opposite','Agree with','Repeat','Praise']
      ],
      [ // set 4
        ['What is the opposite of "deny"?','Admit','Refuse','Reject','Hide'],
        ['credible','Believable','Unbelievable','Funny','Boring'],
        ['obsolete','Out of date','Brand new','Popular','Useful'],
        ['enthusiastic','Very excited','Bored','Angry','Tired'],
        ['aspire','Aim to achieve','Give up','Forget','Copy'],
        ['What is "irony"?','When the opposite of what you expect happens','A type of metal','A rhyme','A true fact'],
        ['negligible','So small it does not matter','Very large','Very important','Dangerous'],
        ['hesitate','Pause before acting','Act quickly','Shout','Run away'],
        ['compatible','Able to work well together','Always fighting','Broken','Different sizes'],
        ['indifferent','Not caring either way','Very interested','Very angry','Very excited']
      ]
    ],
    hard: [
      [ // set 1
        ['ubiquitous','Found everywhere','Very rare','Very old','Hidden'],
        ['ephemeral','Lasting a very short time','Lasting forever','Very large','Very heavy'],
        ['pragmatic','Practical and realistic','Dreamy','Lazy','Emotional'],
        ['benevolent','Kind and generous','Cruel','Greedy','Lazy'],
        ['lethargic','Lacking energy','Full of energy','Angry','Joyful'],
        ['What is the opposite of "verbose"?','Concise','Wordy','Loud','Long'],
        ['scrutinize','Examine closely','Ignore','Destroy','Celebrate'],
        ['tenacious','Not giving up easily','Quitting quickly','Very weak','Very polite'],
        ['What is an "anomaly"?','Something unusual','A normal event','A rule','A copy'],
        ['What is "empathy"?',"Understanding others' feelings",'Feeling bored','Being jealous','Being proud']
      ],
      [ // set 2
        ['What is the opposite of "ephemeral"?','Permanent','Brief','Fleeting','Short'],
        ['cacophony','A harsh mix of sounds','A sweet song','Total silence','A soft whisper'],
        ['ambivalent','Having mixed feelings','Completely sure','Very happy','Very angry'],
        ['juxtapose','Place side by side to compare','Throw away','Hide away','Mix together'],
        ['gregarious','Fond of company','Shy and quiet','Angry','Lazy'],
        ['ostentatious','Showy to impress others','Simple and plain','Quiet','Humble'],
        ['mundane','Ordinary and dull','Exciting','Magical','Rare'],
        ['catalyst','Something that causes change','Something that stops change','A type of rock','A measurement'],
        ['What is the opposite of "candid"?','Guarded','Honest','Open','Direct'],
        ['altruistic','Caring about others more than yourself','Selfish','Lazy','Proud']
      ],
      [ // set 3
        ['paradox','A statement that seems to contradict itself','A simple fact','A long poem','A type of map'],
        ['meander','Wander slowly','Run straight','Stop suddenly','Climb up'],
        ['zealous','Very enthusiastic','Uninterested','Tired','Careful'],
        ['What is the opposite of "ubiquitous"?','Rare','Common','Everywhere','Popular'],
        ['condescending','Acting superior to others','Very humble','Very kind','Very shy'],
        ['enigma','A mystery','A solution','A rule','A machine'],
        ['fastidious','Very fussy about details','Careless','Fast','Lazy'],
        ['euphoria','Intense happiness','Deep sadness','Mild boredom','Sudden fear'],
        ['alleviate','Make less painful','Make worse','Cause','Measure'],
        ['impeccable','Without any fault','Full of mistakes','Average','Broken']
      ],
      [ // set 4
        ['What is the opposite of "benevolent"?','Malevolent','Kind','Generous','Gentle'],
        ['serendipity','A lucky accident','A planned event','Bad luck','A sad ending'],
        ['lucid','Clear and easy to understand','Confusing','Dark','Loud'],
        ['melancholy','Deep sadness','Great joy','Anger','Excitement'],
        ['inquisitive','Curious and asking questions','Not interested','Rude','Quiet'],
        ['venerate','Respect deeply','Mock','Ignore','Fear'],
        ['facetious','Joking at the wrong time','Very serious','Very sad','Very polite'],
        ['What is "onomatopoeia"?','A word that sounds like its meaning','A very long word','A word with no vowels','A borrowed word'],
        ['indolent','Lazy','Hardworking','Clever','Brave'],
        ['audacious','Bold and daring','Timid','Quiet','Careful']
      ]
    ]
  },

  pros: {
    easy: [
      [ // set 1
        ['What is a "deadline"?','Latest time to finish something','Start of a project','A meeting','A holiday'],
        ['punctual','On time','Late','Lazy','Loud'],
        ['negotiate','Discuss to reach an agreement','Refuse to talk','Argue loudly','Sign quickly'],
        ['What is a "budget"?','A plan for spending money','A bank loan','A shopping bag','A salary'],
        ['What is "feedback"?',"Comments on someone's work",'A payment','A complaint form','A mistake'],
        ['collaborate','Work together','Work alone','Compete','Quit'],
        ['What is an "estimate"?','A rough calculation','An exact number','A final bill','A wrong guess'],
        ['What is a "priority"?','Something more important','Something optional','A delay','A rule'],
        ['What is the opposite of "expand"?','Shrink','Grow','Stretch','Widen'],
        ['efficient','Getting results without waste','Slow and costly','Very busy','Very old']
      ],
      [ // set 2
        ['What is an "agenda"?','A list of things to discuss','A salary slip','A holiday plan','A job title'],
        ['What is the opposite of "profit"?','Loss','Gain','Income','Sale'],
        ['What is "revenue"?','Money a business earns','Money a business owes','Office rent','A staff list'],
        ['delegate','Give a task to someone else','Do everything yourself','Cancel a task','Delay a task'],
        ['postpone','Put off to a later time','Do right away','Cancel forever','Repeat'],
        ['flexible','Able to change easily','Fixed','Strict','Slow'],
        ['What is a "resume"?','A summary of your work history','A bank statement','A job contract','A cover photo'],
        ['reliable','Can be trusted','Always late','Careless','Unknown'],
        ['What is the opposite of "approve"?','Reject','Accept','Agree','Allow'],
        ['What is a "schedule"?','A plan of times','A shopping list','A salary','A report card']
      ],
      [ // set 3
        ['What is a "colleague"?','A person you work with','A family member','A customer','A neighbour'],
        ['What is the opposite of "hire"?','Fire','Employ','Train','Promote'],
        ['What is an "invoice"?','A bill for goods or services','A thank-you note','A job offer','A salary slip'],
        ['What is a "promotion" at work?','A move to a higher job','Losing a job','A pay cut','A day off'],
        ['What is a "goal"?','Something you aim for','Something you fear','A mistake','A rule'],
        ['update','Make something current','Delete','Ignore','Copy'],
        ['What is the opposite of "increase"?','Decrease','Grow','Raise','Add'],
        ['What is a "client"?','A customer','A boss','A rival','A cleaner'],
        ['brainstorm','Share many ideas quickly','Sleep at work','Argue loudly','Check emails'],
        ['commute','Travel to and from work','Work from bed','Take a holiday','Change jobs']
      ],
      [ // set 4
        ['What is a "workload"?','The amount of work to do','A heavy bag','A lunch break','A job title'],
        ['What is the opposite of "strength"?','Weakness','Power','Energy','Force'],
        ['What is an "interview"?','A formal meeting to ask questions','A party','A lunch break','A contract'],
        ['achieve','Succeed in doing','Fail at','Avoid','Forget'],
        ['confident','Sure of yourself','Nervous','Lazy','Rude'],
        ['What is a "salary"?','Fixed pay for work','A bonus gift','A tax refund','A loan'],
        ['What is the opposite of "expert"?','Beginner','Master','Professional','Specialist'],
        ['What is a "milestone" in a project?','An important stage','A small mistake','A road block','A daily task'],
        ['assess','Judge or evaluate','Ignore','Celebrate','Copy'],
        ['resign','Leave your job by choice','Get promoted','Start a job','Get a raise']
      ]
    ],
    medium: [
      [ // set 1
        ['mitigate','Make less severe','Make worse','Ignore','Delay'],
        ['comprehensive','Including everything','Very short','Hard to read','Unfinished'],
        ['What is a "discrepancy"?',"A difference that shouldn't be there",'An agreement','A discount','A report'],
        ['leverage','Use something to your advantage','Waste something','Avoid something','Borrow something'],
        ['concise','Brief but complete','Long and detailed','Confusing','Rude'],
        ['redundant','No longer needed','Very important','Brand new','Hidden'],
        ['facilitate','Make easier','Make harder','Stop','Judge'],
        ['tangible','Real and touchable','Imaginary','Expensive','Temporary'],
        ['What is a "consensus"?','General agreement','A strong argument','A vote count','A single opinion'],
        ['What is the opposite of "transparent"?','Opaque','Clear','Open','Honest']
      ],
      [ // set 2
        ['What is the opposite of "mitigate"?','Worsen','Reduce','Ease','Soften'],
        ['scrutiny','Close examination','A quick glance','A big party','A small mistake'],
        ['adhere','Stick to a rule','Break a rule','Make a rule','Forget a rule'],
        ['What is a "benchmark"?','A standard to compare against','A park bench','A type of tax','A final deadline'],
        ['viable','Able to work successfully','Impossible','Too costly','Finished'],
        ['What is an "incentive"?','Something that motivates','A punishment','A delay','A complaint'],
        ['What is the opposite of "tangible"?','Intangible','Real','Solid','Physical'],
        ['allocate','Give out for a purpose','Take away','Waste','Hide'],
        ['feasible','Possible to do','Impossible','Illegal','Unfair'],
        ['subsequent','Coming after','Coming before','At the same time','Never happening']
      ],
      [ // set 3
        ['Who is a "stakeholder"?','Anyone with an interest in a project','A meat seller','A bank robber','A security guard'],
        ['implement','Put into action','Cancel','Discuss','Forget'],
        ['proactive','Acting ahead of time','Waiting to react','Lazy','Angry'],
        ['What is the opposite of "redundant"?','Essential','Extra','Unneeded','Spare'],
        ['scalable','Able to grow easily','Fixed in size','Very heavy','Broken'],
        ['diplomatic','Tactful with people','Rude','Silent','Loud'],
        ['What is a "contingency" plan?','A backup plan','The main plan','A final result','A salary plan'],
        ['expedite','Speed up','Slow down','Stop','Cancel'],
        ['What is "jargon"?','Special words used by a group','A type of food','A spelling rule','Slang for money'],
        ['prerequisite','Something needed first','An optional extra','A final step','A reward']
      ],
      [ // set 4
        ['What is the opposite of "consensus"?','Disagreement','Agreement','Unity','Harmony'],
        ['acumen','Sharp judgment','Poor memory','Bad luck','Laziness'],
        ['endorse','Publicly support','Oppose','Ignore','Hide'],
        ['volatile','Likely to change suddenly','Very stable','Very slow','Very calm'],
        ['In business, "liquidity" means...','How quickly assets become cash','How wet the office is','Number of staff','Total debt'],
        ['unanimous','Agreed by everyone','Agreed by a few','Rejected','Undecided'],
        ['pivotal','Very important','Minor','Optional','Outdated'],
        ['What is the opposite of "expedite"?','Delay','Rush','Speed up','Hurry'],
        ['synergy','Combined effort that gives more','Working alone','A conflict','A shortage'],
        ['streamline','Make simpler and faster','Make complicated','Slow down','Stop']
      ]
    ],
    hard: [
      [ // set 1
        ['obfuscate','Make unclear','Explain simply','Speed up','Repeat'],
        ['magnanimous','Generous and forgiving','Petty','Fearful','Arrogant'],
        ['perfunctory','Done with little care','Very thorough','Highly skilled','Done late'],
        ['Who is a "sycophant"?','A person who flatters to gain favour','A harsh critic','A team leader','A stranger'],
        ['equivocate','Speak vaguely to avoid committing','Speak clearly','Agree fully','Shout'],
        ['quixotic','Idealistic but unrealistic','Practical','Fast','Gloomy'],
        ['intransigent','Unwilling to change views','Flexible','Quiet','Forgetful'],
        ['What is the opposite of "laconic"?','Talkative','Brief','Silent','Calm'],
        ['ameliorate','Make better','Make worse','Measure','Delay'],
        ['esoteric','Understood by only a few','Known by everyone','Very simple','Very loud']
      ],
      [ // set 2
        ['What is the opposite of "obfuscate"?','Clarify','Confuse','Hide','Blur'],
        ['recalcitrant','Stubbornly uncooperative','Very helpful','Very calm','Very quick'],
        ['loquacious','Very talkative','Very quiet','Very tired','Very rude'],
        ['pernicious','Harmful in a hidden way','Very helpful','Very obvious','Very loud'],
        ['obsequious','Too eager to please','Rude','Independent','Lazy'],
        ['sanguine','Cheerfully optimistic','Gloomy','Angry','Bored'],
        ['vicarious','Felt through another person','Felt directly','Never felt','Felt in a dream'],
        ['What is the opposite of "magnanimous"?','Petty','Generous','Forgiving','Noble'],
        ['ineffable','Too great to put into words','Easy to describe','Boring','Useless'],
        ['capricious','Changing mood suddenly','Steady','Patient','Serious']
      ],
      [ // set 3
        ['pusillanimous','Lacking courage','Very brave','Very strong','Very smart'],
        ['What is the opposite of "esoteric"?','Mainstream','Mysterious','Obscure','Secret'],
        ['acquiesce','Accept without protest','Refuse firmly','Argue','Run away'],
        ['ebullient','Full of energy and excitement','Tired','Gloomy','Calm'],
        ['prevaricate','Avoid telling the truth','Speak honestly','Agree','Explain clearly'],
        ['insidious','Spreading harm slowly','Harmless','Obvious','Helpful'],
        ['perspicacious','Quick to understand','Slow to learn','Forgetful','Careless'],
        ['What is an "anachronism"?','Something out of its time','A future plan','A new invention','A daily routine'],
        ['What is the opposite of "ameliorate"?','Worsen','Improve','Fix','Heal'],
        ['inveterate','Having a habit for a long time','New to something','Very young','Easily changed']
      ],
      [ // set 4
        ['What is the opposite of "intransigent"?','Flexible','Stubborn','Firm','Rigid'],
        ['egregious','Shockingly bad','Very good','Slightly odd','Average'],
        ['impetuous','Acting quickly without thinking','Careful','Patient','Slow'],
        ['salient','Most noticeable or important','Hidden','Minor','Boring'],
        ['obdurate','Stubbornly refusing to change','Easily persuaded','Very kind','Very sad'],
        ['garrulous','Very chatty','Silent','Shy','Grumpy'],
        ['What is "ennui"?','Boredom','Excitement','Anger','Joy'],
        ['What is the opposite of "perfunctory"?','Thorough','Careless','Quick','Hasty'],
        ['munificent','Very generous','Very mean','Very poor','Very proud'],
        ['truculent','Eager to argue or fight','Peaceful','Gentle','Shy']
      ]
    ]
  }
};
