# Device catalog: index

One line per labelable device: `id` (kind) Name - summary. Cues: surface markers. Read all of it, then draft.
This file leaves out the boundaries: how to tell look-alike devices apart, and when two labels apply to one passage.
Before a draft is final, look up each device it uses in catalog.md (search for the id) or catalog.json and apply its boundaries.
Headings are families; a family id is never a label.
A variant label also counts as its parent; use the most specific id that fits.
[needs: the surrounding passage] means read around the line before deciding.
[needs: a stage direction or the audio] means the device is heard, not read: label it only where the script's own stage directions call for it.

How much one label covers. Lines are the script's own, numbered from 1, blank ones too. Quote the exact text that shows the device; the range is the first and last line the quote touches.
- A run of the same device doing one job is one label. Start another at a new target, a new exercise, an interruption or a fresh use of a signal.
- A sequence (a yes set, a mental rehearsal) includes the setup and the payoff that make it one. A device inside it is quoted by just the words that do that job.
- For a device that recurs through a long passage, quote the whole only when what lies between is needed to show it. Otherwise mark each occurrence.
- Successive instructions that continue one action on one target are one direct suggestion. A new action or a new target starts another.
- Read around a line for context without stretching the quote over it. Label every device you can point to, even inside a longer one.
- The more specific boundary wins. A line between two families says what each is usually for; it never forbids a device from each on one passage. For a variant, read its parent's boundaries too.

## Session parts

Observations of the present that lead straight into the first exercise are induction. A cue taught only to run the next returns is deepening; the suggestion part starts
when the cue itself becomes the task. A text with no session has no sections.
A label file's `sections` name the part of the session a stretch of lines belongs to. They are stages, not devices:
- `pretalk` **Pre-talk** - Explain the session and give the listener time to ask questions, get ready and decide whether to begin.
  - Cues: opening span before the first eye-closure, fixation or breathing instruction; 'before we begin', 'in this session', 'what you'll experience'; statements about what hypnosis is or is not ('it isn't sleep', 'you stay in control'); listening-condition and stopping instructions ('don't listen while driving', 'you can stop any time'); set-up instructions ('get comfortable', 'headphones on', 'find a quiet place')
- `induction` **Induction** - An induction starts hypnosis with the first exercise, such as watching a point of light or following a breath.
  - Cues: first sustained instruction to fix the gaze, close the eyes, breathe in a set rhythm or relax the body; shift into slow, repetitive, present-tense language after the pre-talk; an entry marker: 'eyes closed', 'that's right', 'now you're beginning to go into trance'; the span ends where depth words ('deeper', 'further down', countdowns to depth) take over
- `deepening` **Deepening** - Deepening invites the listener further into trance, often with a count or a sense of moving down.
  - Cues: dense depth vocabulary: 'deeper', 'further down', 'sinking', 'twice as deep'; countdown or descent imagery (stairs, elevator) immediately after the induction; an arrival line: 'all the way down', 'at the bottom', 'deeper than before'; absence of change-work content (no new habits, traits or triggers yet)
- `suggestion` **Suggestion** - Guide the listener through the experience or change they chose for the session.
  - Cues: transition line after the deepener: 'and now', 'while you rest here', 'your mind is open'; future-tense or posthypnotic language: 'from now on', 'each time you', 'whenever'; dense identity, trigger or belief statements on the file's topic; An announcement of a task still to do stays with suggestion. End before the closing announcement, recap, sealing passage or waking count, whichever comes first
- `emergence` **Emergence** - The close ends temporary suggestions and guides the listener back to the room, on to sleep or into another round.
  - Cues: Start at the first announcement that ends the exercise, even before cue withdrawal or the waking count. 'That was our last turn', 'in a moment I'll bring you back' and 'it's time to return' all qualify; cancellation of temporary effects: 'back to normal', 'all sensation returns'; ascending count or 'wide awake', 'eyes open' near the end of the file; alternatively, 'drift into sleep' or a return to the opening lines


## Induction (`induction`)

Give the listener a first focus for hypnosis, such as a sound, a sensation or a task.

- `eye-fixation` (unit) **Eye fixation** - Give the listener one spot to watch and draw attention to how their eyes feel as they look.
  - Cues: Hold the gaze on a small target as its edges blur, colors soften or the eyes tire; Include blinks during staring. Stop when closing is suggested or the gaze moves to a different target
- `pendulum-fixation` (variant, variant of `eye-fixation`) **Pendulum fixation** - Have the listener follow a swinging object with their eyes until the eyes tire.
  - Cues: Follow a swinging object with the eyes from side to side; Track successive passes of an imagined swing, even behind closed lids
- `spiral-fixation` (variant, variant of `eye-fixation`) **Spiral fixation** - Have the listener gaze into the center of a turning spiral or other looping picture, on a screen or in imagination.
  - Cues: Rest the gaze on the center while the surrounding pattern turns; Picture a coil winding around a fixed opening and keep looking into it
- `candle-fixation` (variant, variant of `eye-fixation`) **Candle fixation** - Have the listener gaze at a flame or small point of light until the eyes tire.
  - Cues: Watch a small flame or light as the rest of the room fades; Watch a flame or small light as the eyes tire or close. Include any immediate check for the glow
- `eye-roll-induction` (unit) **Eye roll** - Have the listener roll the eyes upward, close the lids over them, then let the eyes relax as the body lets go.
  - Cues: [both required] Look up and close the lids with the eyes still raised; [both required] Release the gaze and body on the outbreath
- `peripheral-vision-induction` (unit) **Peripheral vision** - Have the listener fix on a point, then widen awareness to the edges of the visual field without moving the eyes.
  - Cues: [both required] Keep the eyes on a fixed point; [both required] Take in both sides or the edges of the field without moving the eyes
- `eye-closure` (unit) **Eye-closure suggestion** - Suggest the eyelids growing heavy and closing, then treat the closing as the start of trance.
  - Cues: Start at the first invitation or prediction of heavy or closing lids. A blink during staring alone stays with fixation; Ask for the eyes to close or predict a blink that stays shut. A lock requires more than closure
- `progressive-relaxation` (unit) [needs: the surrounding passage] **Progressive relaxation by suggestion** - Name body regions in order and suggest that each one loosens in turn.
  - Cues: Loosen one body region after another in anatomical order. Two neighboring areas suffice; Follow the uninterrupted spread of relaxation from the first named part through the last, without first tensing the muscles
- `tension-release` (unit) [needs: the surrounding passage] **Progressive muscle relaxation** - Have the listener tighten each muscle group for a few seconds, then let go, so the release is felt by contrast.
  - Cues: [both required] Deliberately tighten, press or lift a muscle group and hold briefly; [both required] Release, then notice the contrast or repeat with another muscle group. Include the comparison and any further rounds
- `autogenic-phrases` (unit) **Autogenic training** - Give the listener a short phrase about a body sensation to repeat silently in their own voice.
  - Cues: Silently repeat a first-person formula for heavy or warm limbs, a warm abdomen or a cool forehead; Repeat 'my breathing' or 'my heartbeat' with a calm, even rhythm as the suggested state
- `body-scan` (unit) [needs: the surrounding passage] **Body scan** - Take the listener's attention through the body region by region, asking only that they notice what is there.
  - Cues: [both required] Move attention through successive body regions in order, even just feet to ankles; [both required] Invite observation of what's felt. One 'notice' can govern the whole list. Include the last stop and any immediate question about sensation
- `breath-induction` (unit) **Breath-focus induction** - Turn the listener's attention to their breathing, or set a slow pace for it, as the way into trance.
  - Cues: Begin at the first instruction to follow or notice breathing as the way in. Include the last instruction timed to that breath, even if it closes the eyes; Open by counting breaths or setting the length of each inhale and exhale. Follow the sequence through its last breath-timed instruction
- `counting-induction` (unit) [needs: the surrounding passage] **Counting induction** - Count the listener into trance, with a suggestion at each number and a clear destination at the last one.
  - Cues: Count toward a number identified as entry into trance. Include the announcement and the count through that beat; Count breaths or beats into hypnosis, even if entry is stated only on the last one
- `visualization-induction` (unit) [needs: the surrounding passage] **Visualization induction** - Lead the listener into an imagined scene and let absorption in the scene serve as the trance.
  - Cues: [both required] Enter a place in imagination as the opening exercise; [both required] The sights, sounds or textures of the place displace the real surroundings. Stop when the scene takes over
- `rapid-induction` (unit) **Rapid induction** - Interrupt a familiar action and use the surprise to introduce a brief suggestion of trance.
  - Cues: Interrupt an opening count or gesture with an immediate 'sleep' or 'drop'; A sudden snap, pull or startle launches a one-beat command into trance
- `handshake-induction` (variant, variant of `rapid-induction`) **Handshake induction** - Start a handshake, break it off partway, and suggest trance while the listener's hand hangs with no next step.
  - Cues: [both required] Break off a greeting before the hands finish shaking; [both required] Draw attention to the released hand or fading contact on the way into trance
- `hand-drop-induction` (variant, variant of `rapid-induction`) **Hand drop** - Ask the listener to press lightly on your palm and say 'sleep' as you slip your hand away.
  - Cues: [both required] Remove the supporting palm while the listener presses down; [both required] Give the sleep command as the unsupported hand falls
- `arm-pull-induction` (variant, variant of `rapid-induction`) **Arm pull** - Pair a small, sudden tug on the arm with the command 'sleep' in the same instant.
  - Cues: [both required] A short tug on the hand, wrist or arm, real or imagined; [both required] Time the sleep command to the tug
- `revivification-induction` (unit) **Revivification induction** - Invite the listener to relive a time they felt absorbed as a way into hypnosis.
  - Cues: 'you're there again' followed by a return to trance; Recall a particular trance through its sensations and bring that feeling back now; Relive being lost in music, a story or another activity as the way in
- `pretend-induction` (unit) **Pretend induction** - Ask the listener to act out being hypnotized, and keep the act going in the hope that it starts to feel real.
  - Cues: Ask for a performance of being hypnotized and have the listener keep it up; Invite pretending a trance response while trying it out
- `ideomotor-induction` (unit) **Ideomotor induction** - Suggest a small movement that feels as if it happens by itself, and use that movement as the way into trance.
  - Cues: [both required] Watch for movement without deliberate effort; [both required] Tie its progress to entering trance or losing awareness of everything else
- `arm-levitation` (variant, variant of `ideomotor-induction`) **Arm levitation** - Suggest that one hand grows light and lifts by itself, and tie its rise, or its touching the face, to going deeper.
  - Cues: [both required] A hand or arm floats up without effort; [both required] The rise or eventual touch marks going under
- `magnetic-hands` (variant, variant of `ideomotor-induction`) **Magnetic hands** - Suggest that the hands or fingers are pulled together as if by magnets, and tie trance to the moment they touch.
  - Cues: [both required] Imagine magnetic attraction closing the gap between palms or fingers; [both required] The moment they meet signals a drop into trance, even when the exercise starts as a test
- `arm-lowering` (variant, variant of `ideomotor-induction`) **Arm lowering** - Start with the arm raised, suggest that it slowly sinks by itself, and tie its descent and landing to going into trance.
  - Cues: [both required] A raised hand or arm is suggested to sink slowly, seemingly by itself; [both required] The way down or the landing takes the listener into trance or further under
- `kinesthetic-induction` (unit) [needs: the surrounding passage] **Sensation-focus induction** - Narrow the listener's attention onto one bodily sensation, then let that sensation grow and spread.
  - Cues: [both required] Open by studying one existing point of contact or bodily feeling; [both required] Sustained attention makes that feeling stronger or wider
- `arousal-induction` (variant, variant of `kinesthetic-induction`) [needs: the surrounding passage] **Arousal-focus induction** - Direct the listener's attention to their rising arousal, and tie its growth to narrowing focus and going into trance.
  - Cues: Focus on sexual wanting as the rest of the room falls away; Rising excitement itself draws the listener into trance
- `reinduction-trigger` (unit) [needs: the surrounding passage] **Re-induction trigger** - Give a cue learned earlier as an invitation to return to trance.
  - Cues: Give a familiar word, sound or touch to go back under. Also mark trigger use, choosing its test variant when the result is checked; Use a practiced drop signal during repeated rises and deeper returns. Also mark fractionation for those cycles
- `induction-by-reading` (unit) **Text induction** - Draw the reader into hypnosis by asking them to notice the act of reading as it happens.
  - Cues: As the reader follows the text, point out automatic eye movement or a change in reading pace; Describe the inner reading voice slowing or each new line holding the reader more tightly
- `waking-hypnosis` (unit) [needs: the surrounding passage] **Waking hypnosis** - Keep the listener's eyes open and mind alert while you fix their attention and give direct suggestions.
  - Cues: [both required] Begin with eyes open and alertness maintained or increased; [both required] Direct attention and suggest a specific response while the listener stays awake. Stop at that response
- `nonverbal-induction` (unit) [needs: the surrounding passage] **Nonverbal induction** - Lead someone into hypnosis with gestures, gaze, breath and touch, without speaking.
  - Cues: Stage directions or narration in which gesture, gaze, breath or touch alone brings on trance, with no spoken suggestion; Demonstrate the wanted response, such as closing your own eyes, and wait for the listener to copy it in silence
- `covert-induction` (unit) [needs: the surrounding passage] **Covert induction** - Present the agreed induction as another activity, such as a bedtime story or a sound check.
  - Cues: [both required] Present the opening as a preliminary check or different activity; [both required] Within that activity, quote the cover and the opening exercise through the first clear sign of induction, such as the lids closing or other sounds fading
- `three-handshake-induction` (unit) [needs: the surrounding passage] **Three-handshake induction** - Announce three handshakes and what each will do to the listener's eyes, then shake three times and let it happen.
  - Cues: [both required] Tell the listener ahead of time what each of three handshakes will do, ending with the eyes closed; [both required] Give the handshakes in order, each one completed and tied to its promised effect
- `kinesthetic-ambiguity` (unit) [needs: the surrounding passage] **Kinesthetic ambiguity** - Hold the listener's hand up, touch it lightly here and there with no clear purpose, let go, and use the way it stays up to lead into trance.
  - Cues: [both required] Hold or support the listener's hand and touch it lightly in changing places, so they can't tell what the touches are asking for; [both required] Let go so the hand stays up without having been told to, and use its stillness as the way into trance
- `mesmeric-passes` (unit) [needs: the surrounding passage] **Mesmeric passes** - Sweep your hands slowly down the listener's body, touching lightly or just above it, over and over, to bring on or deepen trance.
  - Cues: [both required] Hands, real or described, sweep slowly along the listener's body in repeated strokes, touching it or just above it; [both required] The repeated sweeps are used to bring on trance or take the listener deeper
- `sleep-transfer` (unit) [needs: the surrounding passage] **Sleep-to-trance induction** - By prior agreement, speak softly to a sleeping person and invite them to answer or follow you without waking.
  - Cues: [both required] Tell someone who is already in natural sleep to go on sleeping; [both required] Invite the sleeper to hear, answer or follow the voice without waking

## Deepening (`deepening`)

Invite someone already in trance to become more absorbed.

- `countdown-deepener` (unit) [needs: the surrounding passage] **Countdown deepener** - Count down, usually from ten or five, and tell the listener that each number takes them deeper.
  - Cues: Count downward during established trance with successive numbers linked to further depth; Include any announcement linking the numbers to depth and stop at the last depth beat. A count into trance or back to waking has a different destination
- `staircase-deepener` (unit) **Descent imagery** - Tie each step of an imagined descent to going deeper into trance.
  - Cues: Imagine moving down steps or floors, each one deepening trance; Map the progress of an imagined downward drift to increasing depth
- `false-bottom` (unit) [needs: the surrounding passage] **False bottom** - When the listener reaches the announced bottom of a descent, declare that it is only the top of a deeper level, or that there is no bottom at all.
  - Cues: Reveal a further descent on reaching the supposed bottom; A promised final step gives way to an endless drop
- `fractionation` (unit) [needs: the surrounding passage] **Fractionation** - Bring the listener partly up, then send them back down, several times, saying each return goes deeper than the last.
  - Cues: [both required] At least two rises toward waking and returns to trance. Quote the consecutive rounds from the first rise through the last drop; [both required] Returns explicitly go further each time. Also mark a practiced return signal when given
- `emotional-fractionation` (variant, variant of `fractionation`) [needs: the surrounding passage] **Emotional fractionation** - Move the listener back and forth between two feelings, saying that a feeling is stronger each time it returns.
  - Cues: [both required] Send the listener from one feeling to another and back again, named or shown through the body, with at least one of them visited twice. Quote from the first feeling through the last return; [both required] Say that a feeling is stronger when it returns, as in 'smugger than before' or 'even softer'
- `breath-deepener` (unit) **Breath-linked deepening** - Tell the listener that every breath out takes them a little deeper, so their own breathing does the deepening.
  - Cues: Each exhale carries the listener further into trance; Successive breaths out each stand for another step down
- `deepening-by-linkage` (unit) **Everything deepens** - Turn every passing thought, background sound or small sensation into a cue to go deeper.
  - Cues: Tie every occurrence of a background sound, word, thought or distraction to going deeper. Quote event and result together. Include the preceding line only to resolve a pronoun or unnamed event; Extend a list of distractions to 'everything' or 'whatever you notice' and give the whole set a depth effect
- `silence-deepener` (unit) [needs: the surrounding passage] **Silence deepener** - Announce a stretch of silence, say that depth grows during it, then stop talking.
  - Cues: Keep sinking while the speaker stops talking; Give a stretch of silence between signals the job of deepening trance
- `losing-numbers` (unit) **Losing the numbers** - Ask the listener to count backward from a hundred, relaxing after each number, and suggest the next numbers fade away.
  - Cues: [both required] Have the listener count backward; [both required] Suggest losing the next number or letting the remaining numbers disappear
- `depth-scale` (unit) **Depth scale** - Give depth a number, level or dial, then move the number and tell the listener their depth moves with it.
  - Cues: Locate current depth on a numbered scale and shift the reading to sink further; Choose a deeper numbered level and move there from the present one
- `cognitive-quieting` (unit) **Mind-blanking** - Suggest that thoughts slow down, drift off or stop, leaving the mind quiet and blank.
  - Cues: Thoughts slow, fade or leave longer gaps until the mind grows quiet; Turn down inner speech or let a thought pass into silence
- `heaviness-lightness` (unit) **Heaviness and floating** - Suggest the body growing heavy and sinking, or weightless and floating, and treat that feeling as a sign of depth.
  - Cues: Tie heavy limbs or the body's sinking into support to going deeper in trance; Make whole-body lightness or floating a sign of greater depth. Local hand weight alone is a sensation
- `physical-deepener` (unit) **Physical drop deepener** - Link a small drop of the hand into the lap to going deeper into trance.
  - Cues: [both required] A lifted hand or arm is allowed to fall during trance; [both required] The drop or landing takes the listener deeper
- `pleasure-deepener` (unit) **Pleasure as deepener** - Suggest that pleasure takes the listener deeper, that depth feels good, or that each strengthens the other.
  - Cues: A pleasant sensation carries the listener further down; Each increase in depth brings more pleasure or comfort
- `vicarious-deepening` (unit) [needs: the surrounding passage] **Vicarious deepening** - Describe another person going into trance, step by step, and let the listener follow along with them.
  - Cues: Follow another person's successive visible signs of going under; Watch someone sink and be invited to go down with them
- `nested-trance` (unit) [needs: the surrounding passage] **Trance within trance** - Guide the listener through a second induction inside a scene they're already imagining in trance.
  - Cues: Inside an existing trance the listener undergoes another induction in imagination. Quote that inner induction through the second entry; The listener enters hypnosis again inside the first trance without waking between
- `approach-deepener` (unit) **Approach deepener** - Tie depth to something coming steadily closer, such as a light, footsteps or a voice, and promise full depth at the moment it arrives.
  - Cues: [both required] A light, sound or other presence approaches the stationary listener; [both required] Decreasing distance means greater depth. Quote the approach and depth link, including arrival if described
- `deepening-by-repetition` (unit) [needs: the surrounding passage] **Deeper and deeper** - Repeat plain depth words, such as deeper, down, further and sinking, all through a passage.
  - Cues: Repeat a depth word across changing nearby phrases about sinking further; A cluster of 'down', 'sink' or 'deeper' keeps urging further descent
- `partial-emergence` (unit) **Partial wake** - Invite the listener to open their eyes, move or speak while staying in trance.
  - Cues: Open the eyes while explicitly staying under; Resume speaking, moving or another waking activity with trance said to continue

## Emergence (`emergence`)

Close the session by naming what ends here and guiding the listener back to the room or into sleep.

- `count-up-emergence` (unit) **Counted wake** - Count the listener back to alertness, ending with a clear invitation to wake on the last number.
  - Cues: Count toward an explicit wake, in either direction. Include the announcement if given and stop at the final return; Successive numbers restore movement and alertness through the final return
- `sleep-ending` (unit) [needs: the surrounding passage] **Drift into sleep** - At bedtime, invite the listener to drift from trance into ordinary sleep as the session ends.
  - Cues: End by turning trance into ordinary sleep without waking; As the voice fades invite continued sleep instead of counting back
- `self-paced-emergence` (unit) **Self-paced wake** - Tell the listener to come back in their own time and open their eyes when they feel ready.
  - Cues: Let the listener choose when to open their eyes to finish; Come back to the room at one's own pace or whenever ready
- `gentle-reorientation` (unit) **Reorientation** - Bring attention back to the listener's body, surroundings, location and the time of day.
  - Cues: At the return, look around the actual room or notice real sights, sounds or points of contact. Mark the direction even inside a waking count; Find one's bearings again by recalling the place, day, time or next activity
- `conditional-wake` (unit) **Conditional wake** - Make waking depend on a particular word, count or event.
  - Cues: Keep the listener under until a specified signal, task or event; Only a particular number or person can wake them, with earlier release ruled out
- `suggestion-sealing` (unit) **Suggestion sealing** - Just before waking, suggest that the changes the listener chose to keep will go on working afterward.
  - Cues: [both required] At the close, gather earlier suggestions with 'everything', 'all of this' or a list; [both required] Say those changes will still hold after waking or in a later situation
- `positive-closing-suggestions` (unit) **Ego strengthening** - Offer a few closing suggestions for everyday well-being, such as confidence, calm or a good night's sleep.
  - Cues: Close with a fresh prediction of well-being such as sleeping well or feeling confident; End with encouragement to meet everyday setbacks more easily or treat oneself more kindly
- `reinduction-seed` (unit) **Next-time-deeper suggestion** - Suggest that the next trance will come faster or feel deeper.
  - Cues: Predict that a later session or replay will bring faster entry or greater depth; Promise to start next time at today's depth or match today's best response immediately

## Suggestion forms (`suggestion-form`)

The ways a suggestion can be worded, as a command, an offer, a link, a question, a quotation or a hint, and followed up once given.


### Ambiguity (`ambiguity`)

Give the listener two ways to hear or understand the same words.

- `phonological-ambiguity` (unit) **Phonological ambiguity** - Use a word or phrase that sounds like a different word, so a second instruction is heard inside the sentence.
  - Cues: In an otherwise clear line a sound-alike yields a second suggestion, as with 'here' and 'hear' or 'no' and 'know'; An ordinary phrase can also be heard as an instruction or state, as with 'your resting' and 'you're resting'. A sustained tangle of repeated sounds belongs to circular wordplay
- `syntactic-ambiguity` (unit) **Syntactic ambiguity** - Write a phrase whose grammar can be parsed two ways, so who does what to whom stays open.
  - Cues: An -ing phrase can name an action on the noun or describe what the noun does; A phrase can attach to two different participants, changing who acts or feels
- `scope-ambiguity` (unit) **Scope ambiguity** - Put a describing word or a soft opening before items joined by 'and', so it is unclear how many of them it covers.
  - Cues: A modifier can apply to just the first coordinated item or to both; A second clause can fall inside or outside the opening hedge, condition or question
- `punctuation-ambiguity` (unit) **Punctuation ambiguity** - Let the last word of one sentence also be the first word of the next, so the two run together.
  - Cues: [both required] Two complete readings run together without a break; [both required] The end of the first must be read again as the start of the second
- `double-meaning` (unit) **Double meaning** - Use a word or phrase that has two senses, so that a sentence about something ordinary also carries the suggestion.
  - Cues: A word such as 'sink' carries two senses across linked phrases without a sustained verbal puzzle; A literal action in the scene also reads as a suggestion through the same word or idiom

### Direct and indirect (`direct-and-hidden`)

How openly a suggestion is made: said outright, hinted at, tucked inside another sentence or put in someone else's words.

- `direct-suggestion` (unit) **Direct suggestion** - Tell the listener what to do or state outright what they feel or will feel.
  - Cues: Group unsoftened directions for one action on one target. Start again at a new action, target, numbered beat or test. Holding a gaze and noticing a blur are separate; Count a response stated outright, even a promised sensation earned by an act or a fragment like 'Five, a little deeper.' Skip bare numbers and announcements like 'Time to come back'; Count the instruction to imagine or operate a control. Skip events merely narrated in the story, headings and printed button labels
- `indirect-suggestion` (unit) [needs: the surrounding passage] **Indirect suggestion** - Describe a response in a way that leaves listeners to infer it could happen to them.
  - Cues: Describe a response in other people without telling the listener to do it or predicting it for them; Give a feeling or change to the speaker or surroundings, as in a room growing quiet, with no matching instruction to the listener
- `embedded-command` (unit) **Embedded command** - Place a command inside a longer sentence that is on its face about something else.
  - Cues: [both required] A longer remark, report or question makes no overt demand; [both required] An intact verb phrase reads as an order on its own, such as 'speak up with confidence' inside 'people who speak up with confidence'
- `interspersal` (unit) [needs: the surrounding passage] **Interspersal** - Scatter the words and phrases of the suggestion through a narrative that is about something else.
  - Cues: [both required] A passage about another subject gives no direct instructions; [both required] Words for one state recur every sentence or two, like 'relax', 'rest' and 'still' in a description of a house. Quote from the first such phrase through the last in the run
- `negative-suggestion` (unit) **Negative suggestion** - Name the response you want inside a mild negation, such as 'don't relax yet', so that it comes to mind without being ordered.
  - Cues: Negate or delay a named response with 'don't', 'not yet', 'no need until' or 'you don't have to'; Ask the listener to try not to notice or produce a specified effect
- `quoted-suggestion` (unit) **Extended quotes** - Deliver the suggestion as something another person said, so it is heard without being addressed to the listener.
  - Cues: Attribute a verbatim command or suggestion to someone in a story; Pass a direct suggestion through layers of reported speakers, quoting the innermost one
- `my-friend-john` (unit) [needs: the surrounding passage] **My friend John** - Describe another person's session so the listener can follow along with each suggestion and response.
  - Cues: [both required] Address suggestions to another person in a narrated or imagined session; [both required] Show that person responding. Quote from the setup of the exchange through the last linked response
- `first-person-scripting` (unit) **First-person suggestion** - Write the suggestion with 'I' meaning the listener, as if the line were their own thought.
  - Cues: Put 'I' or 'my' suggestions in the listener's thoughts or words to repeat; A reading direction or separate voice supplies first-person lines from the listener's position
- `affirmation` (variant, variant of `first-person-scripting`) **Affirmations** - Have the listener repeat positive first-person statements about themselves, usually in the present tense.
  - Cues: Ask for repeated first-person claims of a present ability or quality; A repeated block says what the listener already is, chooses or can do in their own voice

### Suggestions as questions (`suggestions-as-questions`)

Use a question to invite an action, a moment of attention or a little agreement.

- `embedded-question` (unit) **Embedded question** - Fold a question into a statement about the speaker's wondering, so the listener searches for an answer without being asked.
  - Cues: 'I wonder' or 'I'm curious' introduces a question about a response inside a statement; Report uncertainty or wanting to know how, whether or which, leaving the listener free of a direct question
- `conversational-postulate` (unit) **Conversational postulate** - Ask a yes/no question about ability or willingness that the listener answers by doing the thing.
  - Cues: 'Can you' or 'could you' asks for an immediate act as the answer; A question about willingness or objections functions as a request to do the named action
- `tag-question` (unit) **Tag question** - Add a short question to the end of a statement to invite agreement and soften the claim.
  - Cues: A statement ends with a short confirming auxiliary and pronoun such as 'doesn't it?'; Append 'right?' or 'yes?' to a claim for confirmation
- `suggestion-by-question` (unit) **Question as suggestion** - Ask a direct question that the listener can only answer by having or checking for the response.
  - Cues: Ask which, where or how much about a sensation developing now; Invite an inward check for a particular response. 'What, if anything, did you feel?' asks for a report on a past trial

### Linked suggestions (`linked-suggestions`)

Tie the suggestion to something else: a fact, a breath, a reason or another change.

- `contingent-suggestion` (unit) **Contingent suggestion** - Tie the wanted response to something already happening or sure to happen, so one brings the other.
  - Cues: 'As', 'while' or 'when' ties a response to an ongoing or certain event. Three linked actions where each finish prompts the next form a chain; For 'each time', the event must be underway or assured. A cue rule alone or an optional attempt like 'every time you try' falls short. If trying to resist takes the listener deeper, mark 'The harder you resist'
- `stepwise-doubling` (variant, variant of `contingent-suggestion`) **Stepwise doubling** - Tell the listener that a state doubles, or grows by a stated amount, with each count, breath or repetition.
  - Cues: Multiply the current feeling at each recurring beat or event; Add a stated increment to the last level on every repetition
- `compound-suggestion` (unit) **Compound suggestion** - Join a statement the listener can verify to a suggestion with 'and', so acceptance of the first carries to the second.
  - Cues: [both required] A single checkable fact comes first; [both required] Plain 'and' joins it to a proposed change in the same sentence without a timing or causal link
- `the-more-the-more` (unit) **The more... the more** - State that as one thing increases, another increases or decreases with it.
  - Cues: Paired comparisons such as 'the longer ... the quieter' link changes in two quantities; Make one change track another with paired increases or decreases joined by 'as', or a shortened pair like 'the deeper, the better'
- `compounding-loop` (variant, variant of `the-more-the-more`) **Self-reinforcing loop** - Link two changes so each is said to strengthen the other.
  - Cues: Two linked comparisons reverse direction so the second effect increases the first; Each of two changes explicitly makes the other easier or stronger
- `resistance-deepens` (variant, variant of `the-more-the-more`) **The harder you resist** - Suggest that the harder the listener fights a response, the stronger it gets.
  - Cues: Effort to resist a response is said to increase that very response; Defying the speaker makes yielding more appealing as the struggle grows; Dare the listener to get rid of a sensation and say the effort makes it stronger
- `apposition-of-opposites` (unit) **Apposition of opposites** - Suggest two opposite experiences together, each tied to the other.
  - Cues: Suggest simultaneous opposite sensations in two parts of the body; Tie one experience increasing to another decreasing at the same time
- `reason-giving` (unit) **Giving a reason** - Give the listener a reason to follow the suggestion, using words like "because" or "since".
  - Cues: 'Because' or 'since' supplies grounds for a request or invitation; Attach a purpose with 'so that' to explain why to do the named thing. Skip a bare 'to', as in 'press the button to release the lid'
- `breathe-in-breathe-out` (unit) **Breathe in, breathe out** - Give the in-breath something to take in and the out-breath something to let go, so each breath carries a paired suggestion.
  - Cues: [both required] Name something to take in with the inhale; [both required] Name something different to let out or leave behind on the exhale
- `cause-effect-claim` (unit) **Cause-effect link** - Describe a familiar event as the cause of the response you want.
  - Cues: Link a named cause to a response with 'makes', 'causes', 'sends', 'draws' or 'takes', even in 'let that feeling draw you in.' A timing word alone supplies no cause; 'Because', 'so' or 'that's why' presents a response as the result of a fact without asking for it
- `complex-equivalence` (unit) **Complex equivalence** - Tell the listener that something they can observe means they are in the state you want.
  - Cues: An observed event 'means', 'shows' or 'is a sign of' a state or trait; Equate an act with a different meaning using 'is' or 'is another way of'

### Room to respond (`room-to-respond`)

Leave open what happens, when, or whether the listener has to do anything.

- `permissive-suggestion` (unit) **Permissive suggestion** - Name a response and offer it to the listener as an option.
  - Cues: Offer a particular response with 'maybe', 'you might' or 'you can'. Also mark covering all possibilities for a welcomed range including no change; Invite a response with 'let yourself', 'allow yourself', 'if you like' or 'whenever you're ready'. A statement of ability alone gives no offer
- `not-doing-not-knowing` (unit) **Not knowing, not doing** - Tell the listener they need not try, do, understand or even listen, so the response is left to happen automatically.
  - Cues: Explicitly release the listener from trying, knowing, listening or doing anything to produce a response; Include 'without trying to change it' or another release from effort even inside a longer instruction
- `open-ended-suggestion` (unit) **Open-ended suggestion** - Predict a change and let the listener discover what it is.
  - Cues: Predict a change or discovery but leave what changes unnamed; Let the listener supply whatever outcome or benefit fits without listing options
- `covering-all-possibilities` (unit) **Covering all possibilities** - Name the range of possible responses, including no change, and welcome each one.
  - Cues: Offer alternatives including no change and welcome the range explicitly or leave each open for discovery. Include the words of acceptance. No change rules out a time bind; Welcome every way a response can start, such as left, right or both together. Also mark double bind if every option requires that response

### Confirming and strengthening (`confirming-and-strengthening`)

Follow a suggestion up: mark a response as it happens, ask the listener to test or check it, repeat it, or let one suggestion support the next.

- `challenge-suggestion` (unit) **Challenge suggestion** - Invite the listener to try something you've suggested they cannot do.
  - Cues: Name a movement or act made impossible and invite an attempt anyway; Ask the listener to retrieve or say something just suggested missing
- `ratification` (unit) **Ratification** - Confirm a response the moment it happens, marking it as real and as the right thing.
  - Cues: A short 'there it is', 'that's right' or 'just like that' confirms an immediate response without interpreting it as a sign of trance; Bare 'Good' or 'Very good' confirming a response also earns praise. Approval directed at the person alone gives praise
- `ratifying-trance-signs` (unit) **Pacing trance signs** - Point out a small change in the listener's body as a possible sign of trance.
  - Cues: [both required] Point to a specific bodily change that has just occurred or might be noticed; [both required] Interpret it as evidence of entering or deepening trance
- `repetition-of-suggestion` (unit) [needs: the surrounding passage] **Suggestion repetition** - Give the same suggestion several times, word for word or in fresh words.
  - Cues: One full suggestion returns verbatim beyond a closing recap. Mark separated occurrences individually, leaving out what comes between; Restate the same specific response in fresh words. Keep adjacent restatements together
- `suggestion-compounding` (unit) **Compounding** - Tell the listener that each suggestion they accept makes the earlier and later ones stronger.
  - Cues: Accepting each suggestion makes the next easier or stronger; Following new suggestions strengthens a response already obtained
- `convincer` (unit) [needs: the surrounding passage] **Convincer** - Invite the listener to check a response and take what they notice as evidence that they are responding to suggestion.
  - Cues: [both required] Ask for a check or comparison of a suggested effect; [both required] Offer the result as evidence that the listener responded
- `post-session-proof` (variant, variant of `convincer`) [needs: the surrounding passage] **After-the-fact proof** - After waking, invite the listener to check for a sign of a response, like a drawing they made or a difference in how long the session felt.
  - Cues: After waking compare a remembered impression with present evidence of a response; Point to a physical trace of what happened under hypnosis as proof once awake
- `super-suggestion` (unit) **Super suggestion** - Tell the listener that the suggestions you give from here on will all take effect, usually as soon as you say them.
  - Cues: [both required] Cover suggestions still to come as a group, as in 'whatever I say' or 'everything I tell you about your hands', without naming a particular response; [both required] State that they will work, come true or be felt, usually at once
- `universal-quantifier` (unit) **Universal quantifier** - Use all, every, always, never or nothing so the statement covers every case without exception.
  - Cues: 'All', 'each', 'every', 'nothing' or similar covers a whole set without exceptions, even a pair like 'each hand'. Skip a plain total of named things, such as 'when all these parts are dry' or 'both of us'; 'Always', 'never', 'whenever' or equivalent covers every occasion or rules all out
- `modal-operator` (unit) **Modal operator** - Choose can, may, will, must or can't to set whether the response is possible, permitted, certain or required.
  - Cues: 'Can', 'may', 'might' or 'will' states a possible or definite act or feeling of the listener. Exclude polite requests and amounts like 'your share could be five dollars'; 'Must', 'have to', 'can't' or equivalent requires or rules out the listener's response. Skip rules about objects, such as 'the lid must stay on'

### Presupposition and implication (`presupposition`)

Put a claim in the background of what you say, where it is taken for granted or left for the listener to work out.

- `presupposition-unit` (unit) **Presupposition** - Build a claim into the wording as something the listener can take for granted.
  - Cues: A noun phrase such as 'your trance' assumes an unestablished response even under negation; A clause such as 'what you'll enjoy most' takes the response for granted. Prefer the specific variant when a time, phase, awareness, order or manner marker carries it
- `temporal-presupposition` (variant, variant of `presupposition-unit`) **Time-clause presupposition** - Put the wanted response inside a before, after, while, when or as clause, so the sentence treats it as something that will happen.
  - Cues: 'Before', 'after', 'once' or 'until' treats a response as a given time marker; 'While', 'when' or 'as' puts a response still to be established in the time clause
- `ordinal-presupposition` (variant, variant of `presupposition-unit`) **Ordinal presupposition** - Use first, next, another or again so the sentence assumes a series of responses, of which this is only one.
  - Cues: 'First', 'next' or 'last' gives a suggested response a place in an assumed series; 'Another', 'again' or 'once more' assumes a repeated experience or act, including using an object again. Restoring a cue's ordinary meaning repeats no listener action
- `awareness-presupposition` (variant, variant of `presupposition-unit`) **Awareness predicate** - Ask the listener to notice, realize or become aware of the response, so its existence is assumed and only their awareness is in question.
  - Cues: 'Notice' or 'be aware' takes a suggested change as already true; 'Realize', 'discover' or 'recognize' treats the response in its object clause as fact
- `adverb-presupposition` (variant, variant of `presupposition-unit`) **Adverb presupposition** - Use a word like "easily", "still" or "fortunately" to draw attention to one aspect of a response, so the response itself is taken for granted.
  - Cues: 'How easily' assumes the act and asks about manner. 'How much easier' assumes an increase and asks about degree; 'Already', 'still' or an aside like 'fortunately' takes something for granted. 'Do you still want to play?' assumes earlier interest
- `change-of-state-presupposition` (variant, variant of `presupposition-unit`) **Change-of-state verb** - Use begin, continue, keep, stop or return with the response, so the sentence assumes the state that came before the verb.
  - Cues: 'Begin', 'keep' or 'continue' places the response at a particular phase; 'Stop', 'no longer' or 'resume' assumes a prior activity or state
- `presupposed-completion` (unit) **Already-happened framing** - Speak of the effect as already under way or finished, so the listener's only task is to recognize it.
  - Cues: Past or perfect tense presents a suggested change as having happened already; A result phrase such as 'the decision is made' treats the response as complete
- `loaded-question` (unit) **Loaded question** - Ask a question that treats a disputed assumption as settled.
  - Cues: A direct question asks when, why or how much, assuming a desire, motive, trait or history in any straight answer. A current sensation check alone falls short; Asking why something matters assumes the listener already cares. Add self-persuasion if they supply reasons. 'What, if anything' leaves the premise open
- `implication` (unit) **Implication** - Hint at a response the listener can infer without hearing it named.
  - Cues: A temporary limit like 'for now' hints at a later change without stating it; An upper limit on speed or extent suggests an unspoken response that could still be denied
- `if-then-implication` (unit) **If-then implication** - Put an easy, voluntary act after 'if' and suggest what might follow from doing it.
  - Cues: [both required] 'If' names a specific voluntary act still to be done; [both required] The other clause predicts a response if the listener chooses that act
- `enthymeme` (unit) **Unstated premise** - Give an argument with one step left out, so the listener supplies the missing premise or conclusion themselves.
  - Cues: A fact and conclusion leave the listener to supply the rule connecting them; A rule and case, or a fact and a pointed question, leave the conclusion unstated
- `assumed-common-ground` (unit) **Assumed common ground** - Mark a claim as something speaker and listener already agree on, so it passes as a reminder instead of a new assertion.
  - Cues: 'As you know' or 'we both know' presents a full claim as shared knowledge; 'Of course' or 'obviously' treats the assertion as already agreed
- `problem-in-the-past` (unit) **Putting the problem in the past** - Describe a difficulty the listener has now by what has happened so far, and leave open what happens next.
  - Cues: A past or perfect verb describes a limitation the listener has now, as in 'you've found that hard'; 'Up until now' or 'so far' limits the account of a difficulty to the time leading up to the present; A question asks about a present problem as if it were over, as in 'how was that a problem?'

### Artful vagueness (`vague-language`)

Leave out or blur the specifics of a sentence so the listener supplies them from their own experience.

- `nominalization` (unit) **Nominalization** - Name a process or feeling with an abstract noun so the listener fills it with their own meaning.
  - Cues: Expand an action noun into a clause. 'That movement' can mean 'your breath moves' and 'that promise' can mean 'you promised', even as the object of a new instruction; A quality like being still or confident becomes a thing someone has, finds or uses
- `unspecified-verb` (unit) **Unspecified verb** - Use a verb that says something happens without saying how, so the listener does it their own way.
  - Cues: A verb like 'change' or 'let go' leaves the means entirely open; Name a result such as settling an argument or coming to terms without saying how to get there
- `unspecified-referent` (unit) **Unspecified referent** - Talk about 'people', 'a person' or 'that feeling' without saying who or which, so the listener applies it to themselves.
  - Cues: 'A person' or an unnamed someone may respond, without identifying who; 'That feeling', 'one of those sounds' or similar leaves which one unresolved in context
- `comparative-deletion` (unit) **Comparative deletion** - Make a comparison and leave out what it is compared with: more relaxed, deeper, better.
  - Cues: A single comparative like 'easier' or 'more relaxed' leaves the standard unstated, even in a possible outcome. 'Lighter now' supplies a time only. Exclude paired changes such as 'the longer ... the calmer'; A superlative like 'the best way' leaves its comparison group unnamed. Quote each comparison separately, even on successive numbered beats
- `lost-performative` (unit) **Lost performative** - State a value judgment as plain fact, without saying whose judgment it is.
  - Cues: Impersonal 'it's good', 'wise' or 'important' judges an act without naming a judge; Call an action the right or best thing to do as though that verdict were a fact
- `simple-deletion` (unit) **Deletion** - Leave out the object or topic of the sentence: ready for what, aware of what, curious about what.
  - Cues: 'Ready', 'aware' or similar leaves 'for what?' or 'of what?' unanswered even in context; A complete sentence uses 'know', 'notice' or similar without supplying what is known or noticed
- `incomplete-sentence` (unit) **Unfinished sentence** - Break a sentence off before its end so the listener finishes it themselves or is left waiting.
  - Cues: Break off before a grammatically required word and never resume the sentence; Leave the predictable last words of a phrase hanging without replacing them

## Pacing and utilization (`pacing-utilization`)

Start from what is already true for the listener: say it, accept it or put it to use.

- `pacing` (unit) **Pacing** - State things the listener can check right now and find true.
  - Cues: State a present posture, movement or sensation the listener can verify immediately; Describe the listener actually reading, listening or breathing without adding a suggested change
- `utilization` (unit) **Utilization** - Take something the listener already does or feels and give it a job in the exercise.
  - Cues: Accept a named habit or distraction and give it a specific job in the exercise; Use an existing reaction such as giggling or nerves to produce the next response
- `incorporation` (variant, variant of `utilization`) **Incorporation of distractions** - Give a familiar background sound a place in the scene, whether it's already audible or likely to start.
  - Cues: Recast a real sound as a sound or event inside an imagined scene; Give a possible interruption a place in the story in advance, such as a fan becoming wind in a sail
- `symptom-utilization` (variant, variant of `utilization`) [needs: the surrounding passage] **Using the listener's own material** - Build the suggestion from the listener's own words, interests, habits or complaint.
  - Cues: Quote or elicit the listener's own term and reuse it to suggest a response; Build the suggestion from a personal habit, problem or experience explicitly supplied by the listener
- `resistance-utilization` (variant, variant of `utilization`) **Using resistance** - Put the effort of resisting to work on the suggestion.
  - Cues: Give the part resisting a suggestion a specific job such as watching a fingertip; Turn refusal, doubt or vigilance into the exercise itself, as in writing down the reasons for refusing to write
- `permission-giving` (unit) **Permission** - Explicitly permit a response the listener may be holding back.
  - Cues: Say a named act or feeling is okay, fine or allowed; Grant permission outright or invite listeners to give themselves leave for a specific response
- `truism` (unit) **Truism** - State a familiar truth that brings the suggested experience to mind.
  - Cues: A familiar bodily fact anyone could recognize, stated generally without instruction; An ordinary truth about time or experience, independent of this listener's current state
- `clean-language` (unit) [needs: the surrounding passage] **Clean language** - Ask about the listener's own words and images, adding as few of yours as you can.
  - Cues: Repeat the listener's exact word or image and ask about its kind, place, sequence or likeness; Keep the question free of new images, explanations and advice. Asking 'How heavy is the stone?' after they said only 'tight' adds one

## Binds and choices (`binds`)

Offer a choice that shapes what the listener does next.

- `double-bind` (unit) **Double bind** - Offer two or more alternatives that all lead to the same response.
  - Cues: Offer alternatives with the same required response, such as gradual or sudden release, or this chair or that one; Ask which route to take while every answer entails the same act. Prefer a specific variant when it fits
- `conscious-unconscious-bind` (variant, variant of `double-bind`) **Conscious-unconscious double bind** - Give the conscious mind a choice and suggest that the unconscious can do the same job either way.
  - Cues: [both required] Give the conscious mind alternatives; [both required] Assign the same response to the unconscious either way
- `time-bind` (variant, variant of `double-bind`) **Time bind** - Offer two possible times for the same response.
  - Cues: Offer two times for the same response, such as 'now or in a moment', with no option to skip it; Ask whether the same act comes before or after an event. Include an immediate assignment when the choice is when to do it
- `non-sequitur-bind` (variant, variant of `double-bind`) **Non-sequitur double bind** - Offer an apparent choice between two ways of saying the same thing or between unrelated alternatives.
  - Cues: An 'or' question reverses the words but offers exactly the same sequence twice; An 'or' question pairs a response with an unrelated absurd alternative
- `reverse-set-bind` (variant, variant of `double-bind`) [needs: the surrounding passage] **Reverse-set double bind** - Phrase the bind so that a listener who does the opposite of what is said ends up giving the wanted response.
  - Cues: [both required] Doubt or predict a delay in a named response; [both required] Show how both waiting and proving the speaker wrong lead to it
- `false-dilemma` (unit) **False dilemma** - Present two options as the only ones, when others exist, so that rejecting one means taking the other.
  - Cues: Present two different outcomes as exhaustive despite other possibilities; Rule out a middle ground or combination to force an either-or judgment
- `forced-choice` (unit) **Forced choice** - Give the listener a short, closed list of options that really differ, and tell them to pick one.
  - Cues: [both required] Give a closed list of different options and require a selection; [both required] Ask for the answer by word, gesture or silent decision with room to respond. A choice of method without a required answer is a double bind

## Confusion and overload (`confusion-overload`)

Tangle, interrupt, overload or bore the listener's train of thought, so that something simple is welcome.

- `confusion-technique` (unit) **Confusion technique** - Say something grammatical but hard to work out, so that the next simple suggestion comes as a way out.
  - Cues: [both required] Repeat or reverse the same terms across clauses so they trade roles or refer back to one another; [both required] Include the plain suggestion that breaks off the puzzle
- `time-confusion` (variant, variant of `confusion-technique`) **Time confusion** - Tangle past, present and future references until the listener stops tracking when 'now' is.
  - Cues: Rename the same moment from shifting past and future viewpoints before returning to now; Stack relative dates like 'last week's next week' until the time reference doubles back
- `spatial-confusion` (variant, variant of `confusion-technique`) **Left-right confusion** - Tangle left and right, here and there, this and that until the listener stops tracking which is which.
  - Cues: Swap left and right references until the target is unclear; Trade 'here' and 'there' or 'this' and 'that' across shifting viewpoints before a suggestion
- `double-negative-confusion` (variant, variant of `confusion-technique`) **Stacked negation** - Stack two or more negations in a sentence so the listener has to work out what is actually being said.
  - Cues: Nest negatives so one reverses another about the same response; Tangle prohibitions, exceptions or negated efforts and then restate the act plainly
- `non-sequitur` (variant, variant of `confusion-technique`) **Non sequitur** - Drop an irrelevant or illogical statement into the flow, delivered as if it belonged there.
  - Cues: Slip an unrelated assertion between otherwise connected lines; Use 'because', 'so' or similar to draw a suggestion from an unrelated fact
- `wordplay-confusion` (variant, variant of `confusion-technique`) **Circular wordplay** - Loop the same word and its sound-alikes through a sentence until the listener loses track of which sense is meant.
  - Cues: [both required] Repeat one word or a set of sound-alikes at least five times in quick succession; [both required] The repeated sounds switch meanings or grammatical roles, as when 'mind' alternates between noun and verb
- `pattern-interrupt` (unit) [needs: the surrounding passage] **Pattern interrupt** - Break off a sequence the listener knows by heart, and put an instruction in the gap.
  - Cues: Replace the expected next item in a count, list or refrain with a suggestion; Break a familiar saying or action midway and put an instruction in the gap
- `cognitive-overload` (unit) **Cognitive overload** - Ask the listener to track several things at once, then offer one simple thing to do.
  - Cues: Ask for several distinct things to be tracked at once, even in one sentence; Include a release or switch to one focus if it follows. A list of tasks done one after another falls short
- `shock-surprise` (unit) **Surprise** - Break into a calm passage with one sudden word, sound or claim, just before a suggestion.
  - Cues: Break a calm passage with an unexpected sharp sound or sudden cut and an immediate suggestion; An abrupt reversal of tone or words jolts the listener just before a short instruction
- `paradox` (unit) **Paradox** - State something self-contradictory and move on without resolving it.
  - Cues: Following the order would itself violate it; The same assertion requires incompatible states or makes one its own opposite
- `boredom-monotony` (unit) [needs: the surrounding passage] **Monotony** - Repeat nearly identical sentences about an ordinary subject in a flat, even voice.
  - Cues: Cycle nearly identical neutral sentences with only a number, object or similar detail changing. Quote the uninterrupted run; Repeat a flat alternating formula across successive counts or observations. Stop when the pattern breaks
- `distraction-of-conscious-mind` (unit) **Occupying the conscious mind** - Hand the listener's analytical attention a harmless job and say that the rest of them can go on responding.
  - Cues: [both required] Assign a task to the thinking or analyzing mind; [both required] Give the rest of the listener a response during that task. Quote the assignment and the simultaneous response
- `dual-task` (unit) **Concurrent task** - Set a specific ongoing task, such as counting backward, and keep delivering suggestions while the listener does it.
  - Cues: Start with a specific ongoing count, spelling or tally and include suggestions explicitly timed to it; Track a signal and repeat an act as a scene unfolds. Stop at the last linked instruction or the stated endpoint of the task
- `semantic-satiation` (unit) **Semantic satiation** - Repeat a familiar word until it sounds strange or takes a little longer to understand.
  - Cues: Repeat one word at least ten times without a break until it sounds strange or empty; Explicitly direct continued repetition of a single word until it loses its meaning

## Directing attention (`attention-absorption`)

Give the listener's attention one place to rest, or call it back, with a voice, a gaze, a question or their own name.

- `voice-focus` (unit) **Voice focus** - Tell the listener to attend to the speaker's voice and let it be the one thing they follow.
  - Cues: Ask the listener to attend to or stay with the speaker's own voice or words; Follow a particular feature of the speaking voice such as pitch or rhythm
- `narrowing-attention` (unit) **Narrowing attention** - Suggest that everything except one chosen thing fades into the background.
  - Cues: [both required] Let surroundings or competing stimuli recede; [both required] Name the single focus left at the end
- `inward-focus` (unit) **Turning attention inward** - Direct the listener's attention away from the outside world and onto inner sensation, feeling or imagery.
  - Cues: Shift attention explicitly from the outside world to a bodily feeling or thought; Turn from a real object to its inner picture or echo
- `curiosity-hook` (unit) **Curiosity hook** - Raise a question or promise something early, then delay the answer so the listener keeps attending.
  - Cues: Point out missing information and promise the answer later. Quote the question or gap with the promise, stopping before the wait; Pose a puzzle and defer its solution to a named point in the scene
- `direct-address` (unit) **Direct address** - Single the listener out as 'you', so there is no doubt the words are meant for them.
  - Cues: Explicitly single out the listener as the person being spoken to; Isolate 'you' and identify the listener by a detail such as 'the one reading this line'
- `name-use` (variant, variant of `direct-address`) **Term of address** - Address the listener by their name, a pet name or a title, placed where attention should sharpen.
  - Cues: Use a name, title or name slot to address the listener within a line, as in 'That's it, Sam'; Use an endearment to call the listener into the next instruction, including 'my good boy' before a request. After a completed act check for praise instead
- `eye-contact-imagery` (unit) **Hypnotic gaze** - Invite the listener to focus on the speaker's eyes in person, on screen or in imagination.
  - Cues: Ask the listener to meet or hold the speaker's gaze; Imagine or feel the speaker's eyes drawing the listener's gaze back
- `novelty-orienting` (unit) **Novelty orienting** - Change something noticeable, or call for attention outright, to bring a drifting listener back.
  - Cues: Isolate an attention call before the point it singles out; A marked break in speech or sound brings the very next line to the foreground

## Imagery, metaphor and story (`imagery-story`)

Carry the suggestion in something the listener imagines: a scene, a picture, a comparison or a story.

- `guided-imagery` (unit) **Guided imagery** - Lead the listener through an imagined scene step by step, telling them what to see, hear and feel there.
  - Cues: Start where the listener enters an imagined place or is invited to picture it. Follow the exploration through the last detail of that setting; Practicing a task or opening and filling a container alone gives no tour. Add guided imagery when the listener also explores the surroundings
- `split-screen` (variant, variant of `guided-imagery`) [needs: the surrounding passage] **Split screen** - Put a difficulty on one side of an imaginary screen and a possible response on the other.
  - Cues: 'split the screen', 'on one side ... on the other', 'keep both in view'; a difficulty pictured alongside something that might help; look between the pictures while both remain visible
- `safe-place` (variant, variant of `guided-imagery`) **Safe place** - Invite the listener to picture a place that feels safe to them and return to it for rest.
  - Cues: Have the listener picture and explore a place they choose for safety; Send them back to an established refuge in imagination
- `imaginary-screen` (variant, variant of `guided-imagery`) [needs: the surrounding passage] **Imaginary screen** - Have the listener put a memory or image on an imagined screen, then change how near, big, loud or clear it is.
  - Cues: [both required] Place a memory, worry or image on an imagined screen, such as a TV, a cinema or the sky; [both required] Have the listener change how that picture looks or sounds, such as its distance, size, volume or sharpness
- `metaphor` (unit) [needs: the surrounding passage] **Metaphor** - Tell a story or offer an image whose shape matches the change you want, and let the listener draw the parallel.
  - Cues: An image shows a change through a parallel action, like a river wearing away rock by going around it. The comparison stays unstated; A character changes course and gets a different result. Quote the problem through the turn that shows the parallel
- `extended-metaphor` (variant, variant of `metaphor`) [needs: the surrounding passage] **Extended metaphor** - Introduce one image early and return to it at every stage, giving each new suggestion as the next part of that image.
  - Cues: [both required] Return to one symbolic image across separated passages; [both required] Show a new stage or reversal in the image each time. Mark its introduction and each development separately
- `embodied-metaphor` (unit) **State-as-substance** - Give the state a physical form, such as fog, warm liquid or light, that fills, coats or drains from the body.
  - Cues: A feeling flows through the body as a material with color, thickness or weight; A substance spreading through the mind stands for a change in thought or feeling
- `container-imagery` (unit) **Container imagery** - Have the listener imagine a box, vault or other container and put a thought, worry or memory inside it.
  - Cues: Put a thought, concern or memory into an imagined container for storage. That act alone needs no guided scene; Capture a feeling in a vessel and seal it away. Add guided imagery for a surrounding sequence of exploration
- `control-device-imagery` (unit) **Dial imagery** - Have the listener imagine a dial, switch or control panel that sets a sensation, thought level or feeling.
  - Cues: Adjust an imagined instrument that sets the level of an internal state; Operate an imagined switch assigned to a particular feeling
- `mapping-across` (unit) [needs: the surrounding passage] **Mapping across** - Find how two inner pictures differ in size, distance, brightness or sound, then give one the qualities of the other.
  - Cues: [both required] Compare the look, place or sound of two imagined experiences; [both required] Give one of them the qualities found in the other while its content stays the same
- `narrative-transportation` (unit) [needs: the surrounding passage] **Immersive story** - Tell a story with enough plot, character and concrete detail that the listener gets lost in it.
  - Cues: Follow a character through connected events in a specific setting with a goal or obstacle. Quote from the scene setup through the last connected event; Stay in one viewpoint as sensory details and a turn of events change a character's situation. Stop at a break in the story
- `character-identification` (unit) **Character identification** - Give the listener a character to be, or to feel with, so that the character's responses become the listener's own.
  - Cues: Invite the listener into a story character's place to experience their motives or sensations; Switch from observing a character to sharing their perceptions or actions as 'you'
- `deep-trance-identification` (variant, variant of `character-identification`) [needs: the surrounding passage] **Deep trance identification** - In trance, have the listener become a real person who is good at something, see through their eyes and try the skill as they would.
  - Cues: [both required] Have the listener take the inside view of a particular real person known for a skill, whether or not they are told to forget who they are; [both required] Have the listener try the skill as that person, in the room or in imagination
- `second-person-narrative` (unit) **Second-person narration** - Tell the story with 'you' as the protagonist, narrating the listener's actions, perceptions and feelings as they happen.
  - Cues: Start with the first event involving 'you' in an unfolding story, even someone looking your way. Skip a preceding invitation to imagine; Follow the action through the last connected event. Picturing a detail inside the scene keeps the same story going
- `symbolic-ritual` (unit) **Imagined ritual** - Have the listener perform, in imagination, one symbolic act that stands for the change and marks it as done.
  - Cues: [both required] Picture a gesture or ceremonial act; [both required] Its completion explicitly marks a commitment, change of status or break with the past
- `rehearsal-imagery` (unit) **Mental rehearsal** - Have the listener imagine carrying out the wanted behavior, step by step and in detail, as practice for doing it.
  - Cues: Mentally practice a real task in ordered steps. Quote the setup through the last practiced act or its immediate result; Run through a difficult moment and its handling in imagination. Also mark future pacing when a recognizable cue starts the practiced response
- `future-pacing` (unit) **Future pacing** - Walk the listener through a specific moment still to come, picturing it as the suggested response happens there.
  - Cues: [both required] Imagine encountering a particular event in everyday life ahead; [both required] Show the response that event brings back. A date alone is insufficient. Also mark rehearsal if a task is practiced in steps
- `analogy` (unit) **Analogy** - Explain or prompt the wanted response by stating outright that it is like something the listener already knows.
  - Cues: Use 'like' or 'just as' to compare a response with a familiar experience. A material flowing through the body as the feeling itself belongs to state-as-substance; Recall a known experience and explicitly apply its manner or feeling to the suggestion
- `personification` (unit) **Personification** - Describe a body part, a state or an object as having its own will, knowledge or voice.
  - Cues: Give a body part a desire, thought or decision of its own; A state or object waits, speaks or acts with human intentions
- `imagined-substance` (unit) **Imagined substance** - Describe an imaginary drug, gas, oil or drink entering the body, and credit it with causing the response you want.
  - Cues: [both required] Imagine taking in or applying a substance; [both required] Credit contact, intake or dose with the ensuing change
- `sensory-overlap` (unit) **Sensory overlap** - Lead from one sense to another through a detail they share.
  - Cues: Follow a shared feature like motion or rhythm from one sense to another; Use what can already be heard, seen or felt to find the same event through a different sense
- `imagining-to-doing` (unit) [needs: the surrounding passage] **From imagining to doing** - Start an action as something to picture, then let the wording slide into telling it as happening now.
  - Cues: [both required] Introduce an act as imagined or dreamed; [both required] Drop that framing without announcing a switch and report the same act as happening here and now
- `guide-in-character` (unit) **Guide in character** - Put the speaker into the imagined scene as a figure who is physically there, and keep giving the listener instructions from that position.
  - Cues: [both required] The speaker places or moves themselves inside the imagined setting; [both required] Give directions from that position or through an object handled there. Stop at the last direction tied to the guide's action
- `sensory-specific-language` (unit) **Sensory language** - Give the listener a specific sight, sound, texture, smell or taste to imagine.
  - Cues: Begin with the first concrete color, sound, texture, taste, smell or temperature offered to imagine. Include nearby descriptions even if 'imagine' came earlier; Give a suggested feeling a specific quality or sensory comparison. Include adjacent repetitions and similes describing that same feeling
- `sensory-detail-immersion` (unit) **Multi-sensory description** - Describe a scene or sensation in dense detail across several senses so it takes over attention.
  - Cues: Describe one scene through at least three senses in quick succession; Lead the listener through three or more senses of the same experience with successive perception verbs
- `compulsion-blowout` (unit) [needs: the surrounding passage] **Compulsion blowout** - Have the listener push one quality of a craved picture or sound, such as its size, further and faster until it turns absurd and the pull gives out.
  - Cues: [both required] Make one quality of a craved picture or sound grow quickly, well past what makes sense; [both required] Keep going until the image breaks, turns ridiculous or loses its pull
- `swish-pattern` (unit) [needs: the surrounding passage] **Swish pattern** - Have the listener picture what sets off a habit, then make a small picture of who they'd like to be rush up and cover it, again and again.
  - Cues: [both required] Swap a picture of what sets off a habit or reaction, in one quick move, for a picture of the listener as they'd like to be; [both required] Clear the view after the swap, then start again from the first picture
- `spinning-feelings` (unit) [needs: the surrounding passage] **Spinning feelings** - Ask where a feeling sits in the body and which way it seems to turn, then have the listener spin it faster, slower or the other way.
  - Cues: [both required] Ask the listener to notice which way a feeling in the body turns, rolls or circles; [both required] Have them change that motion by speeding it up, slowing it, stopping it or reversing it

## Dissociation and parts (`dissociation`)

Separate the listener from part of their experience, or divide the self into parts and characters that can be addressed one at a time.

- `watching-from-outside` (unit) **Watching from outside** - Invite the listener to watch themselves from a spot across the room or above the scene.
  - Cues: [both required] Give the listener a viewpoint outside their body; [both required] Have them see themselves or their own experience from there
- `observer-self` (unit) **Observer self** - Set up a calm part of the listener that only watches, while the rest of them responds.
  - Cues: Set aside a watching part while the rest participates; Have an inner observer quietly notice the listener's own response
- `automaticity-framing` (unit) **It happens by itself** - Word a response as something that happens to the listener, separate from their own doing.
  - Cues: A response happens 'by itself' or without the listener's help; A movement, thought or expression begins with no actor named and the listener watching it unfold
- `conscious-unconscious-split` (unit) **Conscious-unconscious split** - Speak of the conscious and unconscious minds as two separate listeners, and address suggestions to the unconscious one.
  - Cues: Address the unconscious separately from the conscious listener; Give the unconscious knowledge or work distinct from the conscious mind's. If conscious alternatives lead to the same unconscious result, use the conscious-unconscious double bind
- `parts-work` (unit) **Parts work** - Address a part of the listener picked out by what it does, such as 'the part of you that worries', as if it were a separate person.
  - Cues: Address a part identified by what it does or wants; Invite a functionally defined part forward, thank it or give it a job
- `positive-intention` (variant, variant of `parts-work`) **Positive intention** - Treat the part that objects or causes the problem as well-meaning, and ask or state what it is trying to do for the listener.
  - Cues: Ask what good a troublesome habit or part is trying to do; Identify the helpful aim behind a difficult behavior separately from its method
- `core-transformation` (variant, variant of `positive-intention`) [needs: the surrounding passage] **Core Transformation** - Ask a part what it wants, then what it wants through having that, until it reaches a state like peace, and carry that state back through each answer to the problem.
  - Cues: [both required] Ask a part what it wants, have it imagine having that, and ask what it wants through having it, for at least two rounds toward a deep state; [both required] Bring the state it reached back through the earlier answers to the habit or situation it started from
- `body-dissociation` (unit) **Body detachment** - Suggest that a limb or the whole body feels distant, absent or as if it belongs to someone else.
  - Cues: A body part feels far away, misplaced or as if it belongs to someone else; Separate the location of the resting body from that of the experiencing mind
- `alter-persona` (unit) **Persona** - Give the listener a named character with traits of their own who steps forward while the everyday self steps back.
  - Cues: [both required] A named alternate character with distinctive behavior comes forward; [both required] The listener's ordinary self steps back or watches from behind
- `externalization` (unit) **Externalization** - Take a thought, feeling or the listener's will and place it outside them as an object or agent.
  - Cues: Turn an inner experience into a distinct physical object outside the listener to examine, set down or hand over; Put a feeling outside as a separate character the listener can face
- `pronoun-shift` (unit) **Pronoun shift** - Change the pronoun used for the listener partway through, so the grammar itself separates them from who they were a moment ago.
  - Cues: Switch from 'you' to 'I' for the listener's own experience; Replace 'you' mid-passage with 'we' including the listener or 'it' referring to that same listener
- `perceptual-positions` (unit) [needs: the surrounding passage] **Perceptual positions** - Take the listener through one encounter three times, through their own eyes, through the other person's, and as an observer watching both.
  - Cues: [both required] Go through the same encounter from inside the listener and again from inside the other person, looking back at the listener; [both required] Go through it once more as an onlooker who can see both people

## Conditioning (`conditioning`)

Devices that use practice, cues or consequences to shape what the listener does or feels.

- `practice-schedule` (unit) **Repeat listening** - Tell the listener how often and for how long to listen or practice.
  - Cues: Schedule repeated listening across named days or intervals; Set a frequency and period for practicing a skill between sessions
- `habit-cue` (unit) **Implementation intention** - Invite the listener to make a plan that ties a small action to a familiar daily routine.
  - Cues: Ask the listener to choose or complete a plan linking a familiar moment to an act; Have them adopt a first-person 'when this happens, I'll do that' commitment
- `overlearning` (unit) [needs: the surrounding passage] **Drill** - Fire the cue, get the response, reset, and do it again many times in one session.
  - Cues: [both required] Repeat the same signal and response with a reset between attempts. Include consecutive attempts through the last response or reset; [both required] Look for practice wording, numbered rounds or a request to go faster. A cue accompanying a growing feeling without a reset gives no drill
- `mantra` (unit) [needs: the surrounding passage] **Mantra** - Repeat one short phrase, or a few short lines, many times over without changing a word.
  - Cues: Repeat one phrase or short set of lines as a sustained chant, typically five or more times. Mark just the unbroken run; Direct a voice or the listener to keep cycling the same words rhythmically, even silently
- `repeat-after-me` (unit) **Repeat after me** - Tell the listener to say the suggestion themselves, aloud or silently, in words the writer supplies.
  - Cues: Ask the listener to echo the exact words supplied aloud; Give specific words to repeat silently in the listener's own voice

### Classical conditioning (`classical-conditioning`)

Devices that pair a cue with an experience or change an association through practice.

- `stimulus-pairing` (unit) [needs: the surrounding passage] **Pairing** - Present the same cue each time a feeling begins or grows stronger.
  - Cues: [both required] Present the same signal at least three times. Quote the continuous series of pairings; [both required] The signal accompanies the onset or growth of the same feeling each time. A familiar signal calling up a response between resets gives no pairing by itself
- `pleasure-pairing` (variant, variant of `stimulus-pairing`) [needs: the surrounding passage] **Pleasure pairing** - Name a word, act or idea again and again while the listener feels pleasure or arousal, so that it may come to feel good itself.
  - Cues: Repeat a word, act or idea alongside pleasure already present or building independently. Include the feeling and the repetitions; Count the target returning with an ongoing pleasure. A pleasant response called up by an established cue gives no pairing by itself. A pleasure earned by an act gives reward
- `evaluative-conditioning` (unit) [needs: the surrounding passage] **Evaluative conditioning** - Place a neutral thing next to things the listener already likes or dislikes, so it takes on their value.
  - Cues: Repeat a target alongside different liked images or experiences without arguing for it; Alternate the same target with unpleasant details. Mark the run of associations, ending with the last linked detail
- `higher-order-conditioning` (unit) [needs: the surrounding passage] **Second-order conditioning** - Pair a new signal with a familiar one so the listener can try the new signal on its own.
  - Cues: [both required] Present a new signal immediately before a familiar one that evokes the response; [both required] Repeat the pair in that order. A direction to repeat it counts. Include an immediate try of the new signal alone if given
- `counterconditioning` (unit) [needs: the surrounding passage] **Counterconditioning** - Bring up something that sets off an unwanted reaction while the listener is in an opposite state, such as deep calm, so the new reaction can take its place.
  - Cues: Bring a difficult stimulus to mind while a competing feeling is explicitly maintained; Alternate the troubling image with a return to calm and reintroduce it with that calm
- `stimulus-discrimination` (unit) [needs: the surrounding passage] **Discrimination** - Alternate two similar signals and follow just one with the experience you want it to predict.
  - Cues: Present similar signals in contrast, letting one pass while the other evokes the response; Demonstrate the same word in different voices or contexts with the response reserved for one
- `extinction` (unit) [needs: the surrounding passage] **Extinction** - Present a familiar cue several times without the event it used to predict.
  - Cues: Repeat a familiar signal while explicitly withholding the event it used to predict; Run repeated imagined trials in which the expected follow-up never comes
- `covert-sensitization` (unit) [needs: the surrounding passage] **Covert sensitization** - Have the listener imagine starting a habit they want to drop and feel nausea, a foul taste or disgust right then, often with relief as they turn away.
  - Cues: [both required] Imagine beginning a habit the listener wants to stop, such as reaching, lifting or lighting; [both required] Bring nausea, a foul taste or smell, or disgust at that same moment. Include the relief on turning away when it is given

### Operant conditioning (`operant-conditioning`)

Devices that change how often the listener does something by controlling what follows it: reward, relief, cost, or nothing.

- `positive-reinforcement` (unit) **Positive reinforcement** - Give the listener something they value right after an action you'd like them to repeat.
  - Cues: Explicitly award something desirable for a named action; Promise an added benefit each time a specific response occurs. Prefer the applicable reward variant
- `praise` (variant, variant of `positive-reinforcement`) **Praise** - Say a short word of approval the moment the listener does the wanted thing.
  - Cues: Approve what the listener did with 'well done', 'good girl' or similar. An approving title alone needs no ratification; Bare 'Good' or 'Very good' immediately confirming a response also gets ratification. Mark separate approval and confirmation on their own words
- `pleasure-reward` (variant, variant of `positive-reinforcement`) **Pleasure as reward** - Suggest a burst of pleasant feeling that arrives the moment the listener complies.
  - Cues: Deliver or promise a pleasant sensation for a specific act. Include the words saying what earns it; Quote a promise and its later fulfillment separately when a cue or act between them gives the listener a chance to earn it. Keep each condition with its reward
- `clicker-training` (variant, variant of `positive-reinforcement`) [needs: the surrounding passage] **Marker signal** - Use one brief, distinct sound or word to mark the exact moment the listener gets it right, with the reward to follow.
  - Cues: Define a short sound or word as marking success and earning a reward; Place a distinct marker exactly as an act occurs and confirm what that act earned
- `negative-reinforcement` (unit) **Negative reinforcement** - Let the wanted response end something unpleasant, so the relief strengthens that response.
  - Cues: A named response stops an ongoing unpleasant sound, pressure or demand; Doing the requested thing releases the listener from an existing effort or burden
- `punishment` (unit) **Punishment** - Follow a behavior with a consequence meant to make it less likely to happen again.
  - Cues: Impose extra work or another penalty for a named lapse; Tie a loss or temporary exclusion to a specific unwanted action. Prefer the matching penalty variant
- `response-cost` (variant, variant of `punishment`) **Response cost** - Take back a point or privilege the listener already has each time they do the thing you want to see less of.
  - Cues: [both required] Establish an existing balance of rewards or a privilege already held; [both required] Deduct from it or take it away for a specified lapse
- `time-out` (variant, variant of `punishment`) **Time-out** - Pause the chance to earn a reward for a short, stated time after a behavior the listener wants to reduce.
  - Cues: [both required] A named lapse blocks chances to earn a reward; [both required] Specify the interval or missed round after which eligibility returns
- `ordeal` (variant, variant of `punishment`) [needs: the surrounding passage] **Ordeal** - Agree on a dull, harmless job the listener will do every time a small unwanted habit shows up, so that keeping the habit becomes more trouble than dropping it.
  - Cues: [both required] Set a dull, harmless job to be done each time a habit the listener wants to lose shows up; [both required] Present the job as something the listener has agreed to and can call off
- `shaping` (unit) [needs: the surrounding passage] **Shaping** - Reward an easy version of a skill, then raise the standard in small steps as the listener improves.
  - Cues: Reward an easier version then require more of the same performance to earn the reward again; Praise successive approximations as the standard for the final behavior advances
- `intermittent-reinforcement` (unit) [needs: the surrounding passage] **Intermittent reinforcement** - Reward some responses and leave others unrewarded, on a predictable or variable schedule.
  - Cues: Reward only selected repetitions of the same act by number, chance or unpredictable choice; Show identical attempts sometimes earning a reward and sometimes explicitly passing without one
- `differential-reinforcement` (unit) **Differential reinforcement** - Reward one response and give nothing for the other, so the listener shifts toward the rewarded one.
  - Cues: Contrast two behaviors, rewarding one and ignoring the other; Reward a period without a named behavior and skip the reward when it occurs
- `chaining` (unit) **Behavior chaining** - Link several responses into a fixed sequence, so finishing each one is the signal to start the next.
  - Cues: [both required] Teach at least three different actions in fixed order; [both required] Completing one act cues the next, explicitly or by repeating the end state at the next instruction
- `premack-principle` (unit) **Premack principle** - Make something the listener wants to do available only after they do something they want less.
  - Cues: Make finishing one task the price of permission for a preferred activity; Resume a desired activity only after a specified job is complete
- `token-economy` (unit) **Token economy** - Give points or tokens for a particular action and let the listener trade them for a reward.
  - Cues: [both required] Earn a countable token for each response; [both required] State what an accumulated total buys
- `deprivation` (unit) **Deprivation** - Hold back something the listener wants for a while, so it is worth more when you offer it as a reward.
  - Cues: Before any lapse, withhold a familiar reward for a stated stretch and name the next chance to earn it; Set a time away from something enjoyed and predict or ask about wanting it when it returns
- `satiation` (unit) **Satiation** - Offer a reward freely for a while to see whether the listener loses interest in earning it.
  - Cues: Give a reward in abundance and ask what another would be worth; Repeat an enjoyable experience until interest drops or the listener turns away
- `self-reinforcement` (unit) **Self-administered reinforcement** - Teach the listener to reward themselves each time they do the wanted behavior, so it continues without the speaker.
  - Cues: Have listeners praise themselves for completing a specific action; Ask them to give themselves a pleasant feeling as a reward for responding
- `group-contingency` (unit) **Group contingency** - Make a shared reward or penalty depend on what members of the group do.
  - Cues: Tie a shared reward to a combined total or everyone's performance; Make one person's outcome depend explicitly on another participant's behavior

### Triggers and anchors (`triggers-anchors`)

Link a cue to a response, call it up, limit its use, or leave a response for after the session.

- `anchoring` (unit) **Anchoring** - Build or recall a state, and at its strongest moment attach a distinct cue so the cue can bring the state back.
  - Cues: Build or recall a feeling and introduce a distinct signal at its strongest point; Pair a gesture or word with the return of a particularly clear feeling so the two go together
- `spatial-anchoring` (variant, variant of `anchoring`) [needs: the surrounding passage] **Spatial anchoring** - Keep one spot in the room for one feeling or kind of talk, then go back to it when you want that feeling again.
  - Cues: [both required] The speaker sets aside one spot or seat in the room, on stage or in a scene for one feeling, point of view or kind of talk; [both required] The speaker or listener goes back to it on purpose to bring the same thing up again
- `sliding-anchor` (variant, variant of `anchoring`) [needs: the surrounding passage] **Sliding anchor** - Slide a touch along the arm as a feeling grows, so each spot stands for a strength, and the listener can try turning it up or down later.
  - Cues: Move a touch along a line on the body while a feeling builds, so that each position goes with a strength; Raise or lower a feeling by sliding a touch one way or the other, with its position setting how strong the feeling is
- `trigger-installation` (unit) **Trigger installation** - Tell the listener what response a particular cue is meant to bring each time it appears.
  - Cues: Give a specific signal a standing meaning by naming the response it will call up; Assign a response for later occurrences of a signal. 'Each time' alone adds no contingency. A familiar cue getting faster or stronger with use gives trigger strengthening
- `trigger-word` (variant, variant of `trigger-installation`) **Trigger word** - Choose a word or short phrase and tell the listener what will happen whenever they hear, read or say it.
  - Cues: In 'when I say', 'each time you hear' or similar, assign specific words a response for later uses. Add contingent suggestion only for an ongoing or certain event timing the response; Give a written or silently repeated phrase a response rule. Quotation, emphasis or use of a familiar word alone gives no installation
- `sound-trigger` (variant, variant of `trigger-installation`) **Sound trigger** - Choose a sound with no words, such as a snap, bell or tone, and tell the listener what will happen whenever they hear it.
  - Cues: A rule assigns a particular nonverbal sound a response whenever heard; A pattern of notes, clicks or other sounds is given a repeatable effect. A sound direction alone gives no rule
- `physical-trigger` (variant, variant of `trigger-installation`) **Physical trigger** - Choose a touch, gesture, posture or worn object and tell the listener what will happen whenever they do it, feel it or put it on.
  - Cues: Give a specific touch or gesture a repeatable effect; Assign a response to taking a posture or putting on an object
- `visual-trigger` (variant, variant of `trigger-installation`) **Visual trigger** - Choose a specific image, color, symbol or object and tell the listener what will happen whenever they see it.
  - Cues: Give seeing a particular image, color or shape a repeatable effect; Assign a response to each showing or sighting of a particular object
- `environmental-trigger` (variant, variant of `trigger-installation`) **Everyday-cue trigger** - Use an ordinary event that happens without prompting as a cue for a response in daily life.
  - Cues: Assign a recurring response to an ordinary event in daily surroundings; Make a familiar routine already performed the signal for a suggested change, beyond planning a deliberate act
- `internal-trigger` (variant, variant of `trigger-installation`) **Internal-event trigger** - Choose one of the listener's own thoughts, feelings or urges and tell them what will happen whenever it appears.
  - Cues: Give the onset of a particular thought, urge or feeling a response rule; Make noticing an inner event a signal for a specific action. Add contingency only if an ongoing or certain event times it
- `thought-replacement` (variant, variant of `trigger-installation`) **Thought replacement** - Name one unwanted thought and suggest that whenever it appears it stops, or turns into a chosen one.
  - Cues: Specify the thought that cuts off as soon as it starts; At the onset of a particular thought substitute different words in its place
- `trigger-use` (unit) [needs: the surrounding passage] **Trigger use** - Give a cue the listener already knows to bring back the response you practiced.
  - Cues: Give an established word, sound or gesture now, on its own or with its response. Start a fresh span for each use. Discussion or a rule alone falls short; Invite use of a familiar signal on oneself now. A pause alone leaves it a use. Prefer the test variant for a checked result
- `trigger-test` (variant, variant of `trigger-use`) [needs: the surrounding passage] **Trigger test** - Give an agreed cue and check what the listener notices.
  - Cues: Give a familiar signal, then ask about the result, invite comparison or comment on what happened. A pause alone gives trigger use. A test already counts as use; Start at the announcement of this trial, including any reset it directs. Otherwise start at the signal. End at the last question or comment about the result
- `trigger-stacking` (unit) [needs: the surrounding passage] **Stacking anchors** - Link several responses to one cue so the listener can try them together.
  - Cues: Add a second response to the same cue while keeping its earlier effect; Elicit different feelings in turn and pair each with the identical signal
- `trigger-chaining` (unit) [needs: the surrounding passage] **Chaining anchors** - Set triggers up in sequence so that each one's response is the cue for the next.
  - Cues: Make the result of one signal the signal for the next response; Repeat a feeling as the starting condition of the next link in a sequence
- `collapsing-anchors` (unit) [needs: the surrounding passage] **Collapsing anchors** - Try the cues for a mild worry and a stronger welcome feeling together to see if the worry eases.
  - Cues: [both required] Identify two signals for competing feelings, such as worry and calm; [both required] Activate both at the same time
- `trigger-reinforcement` (unit) **Trigger strengthening** - Suggest that the response to a cue may come faster or feel stronger with each use.
  - Cues: Promise a quicker or easier response with successive uses of the same cue; Say the same cue evokes a stronger feeling each time compared with the last
- `trigger-scope` (unit) **Trigger conditions** - State who may use the signal and the circumstances in which the listener wants to respond.
  - Cues: Start at the first stated limit on who may give the cue or where it works, even 'in this scene' inside the installation sentence; Name an exception or round outside which the cue has no effect. A future end point alone gives expiry
- `shared-trigger` (variant, variant of `trigger-scope`) **Shareable trigger** - Name another person who may give the cue when the listener agrees.
  - Cues: Extend permission to another person to give an established signal; Invite someone new to use a familiar cue for the same response
- `trigger-removal` (unit) **Trigger removal** - Withdraw the suggestion attached to a particular cue or set of cues.
  - Cues: Withdraw the assigned effect of an established signal now, individually or as a set; Restore a cue to its ordinary meaning. Ending an ordinary suggestion or restoring movement alone gives cancellation
- `trigger-expiry` (unit) **Expiry clause** - Set a time or event when the invitation to respond to a cue ends.
  - Cues: Set a future end point for a cue's power when assigning it; Limit the number of effective uses before the signal loses its meaning
- `stimulus-generalization` (unit) **Extending a trigger** - Tell the listener that an established cue can bring the same response in another form or setting.
  - Cues: Carry an established response to a new setting with the same signal; Extend an existing response to another form, speaker or version of its cue
- `posthypnotic-suggestion` (unit) **Posthypnotic suggestion** - Suggest during hypnosis a response meant to occur after hypnosis ends, often when a particular cue appears.
  - Cues: During hypnosis suggest a response explicitly after waking or after the session; Suggest an everyday response clearly beyond the return to alertness. 'Later' or eye opening alone leaves that uncertain
- `hypnotic-seal` (unit) **Hypnotic seal** - Suggest that nobody else, or nobody without the listener's permission, will be able to hypnotize the listener.
  - Cues: Say that another hypnotist, or anyone else, will be unable to hypnotize the listener; Allow hypnosis only by a named person or only with the listener's permission, with everyone else shut out

## Compliance and commitment (`compliance`)

Use the order of your requests, what the listener has already said or done, or a name you give them, to make the next yes easier.

- `compliance-ladder` (unit) [needs: the surrounding passage] **Compliance ladder** - Ask for a series of small agreements or acts, ordered easy to hard, so each one makes the next easier.
  - Cues: In one passage, make at least three requests in sequence, each adding something to the last, such as more notes, a longer hold or a more personal request. End at the last increase; Or, across sessions or sections, cite the earlier level and ask for a specific increase. One such increase is enough
- `yes-set` (variant, variant of `compliance-ladder`) [needs: the surrounding passage] **Yes set** - Invite a run of easy yeses, then ask the main question in the same rhythm.
  - Cues: [both required] At least three consecutive statements or questions the listener can confirm from present facts, common knowledge or what they just did; [both required] Follow in the same rhythm with a request or a claim those facts don't establish. Quote from the first check through that claim or request
- `no-set` (variant, variant of `yes-set`) [needs: the surrounding passage] **No set** - Ask a run of questions where 'no' is the easy, friendly answer, then make a request in the same rhythm.
  - Cues: [both required] At least three questions in a row where 'no' is the expected answer and goes along with the speaker; [both required] Follow with a request or suggestion, either as one more question where 'no' means go ahead or as a plain invitation
- `foot-in-the-door` (variant, variant of `compliance-ladder`) [needs: the surrounding passage] **Foot in the door** - Get a small request granted first, then make the larger related request you wanted all along.
  - Cues: [both required] Ask for one small act and acknowledge or check its completion; [both required] Only then make a larger related request
- `micro-compliance` (variant, variant of `compliance-ladder`) [needs: the surrounding passage] **Small physical tasks** - Give a few easy movement instructions to get the listener used to following the voice.
  - Cues: Ask for two or more separate small physical acts in a row, like planting the feet and resting the hands on a table. Tighten, hold and release are phases of one exercise; Follow one easy bodily act with another and point out the ease of following
- `door-in-the-face` (unit) [needs: the surrounding passage] **Door in the face** - Ask for more than you expect to get, let the listener refuse, and come back at once with the smaller request you wanted.
  - Cues: [both required] Actually make a large request and encounter refusal or reluctance; [both required] Retreat immediately to a smaller related request
- `low-ball` (unit) [needs: the surrounding passage] **Low-ball** - Get a yes to a request, then reveal an extra cost or condition.
  - Cues: Reveal an additional cost or task after agreement to the original request; Redefine how an agreed amount is counted so it takes more than promised
- `thats-not-all` (unit) **That's not all** - State the offer, then improve it with a bonus or a lower cost before the listener has answered.
  - Cues: Add a benefit before the listener can answer the offer; Reduce a request unprompted before any refusal
- `commitment-consistency` (unit) **Commitment and consistency** - Point to something the listener already said or agreed to and ask for behavior that matches it.
  - Cues: Recall a stated goal or promise and use it to ask for a matching step. End at the first complete linked request; Invoke keeping one's word to prompt action. Leave later prices or payment terms to the money request unless they renew the appeal
- `public-commitment` (unit) **Stated commitment** - Invite the listener to put a specific promise into words, aloud or in writing.
  - Cues: Have the listener voice a definite pledge about future conduct; Ask for a written or signed commitment to a particular action
- `labeling` (unit) **Labeling** - Tell the listener they are a certain kind of person, then ask for behavior that fits the label.
  - Cues: Assign a trait and immediately ask for behavior that fits it; Place the listener in a type of person and use that type's supposed habits to support a request
- `obedience-task` (unit) **Task assignment** - Give the listener a specific action to carry out, during the session or afterward.
  - Cues: Name an assignment or order and specify the act that completes it, even if due immediately. Add time bind for a choice of when to do it; Set a job with a deadline, completion standard or final arrangement. Quote the order through the required act or condition. Leave out a following wait unless it sets that condition
- `financial-ask` (variant, variant of `obedience-task`) **Money ask** - Ask for a tip, payment or tribute as part of the script.
  - Cues: Ask for a tip, transfer, paid contribution or tribute in money. Include linked payment details; Direct the listener to hand over money even in an imagined scene. Add reciprocity for a return explicitly requested for a gift
- `recruitment-ask` (variant, variant of `obedience-task`) **Recruiting others** - Ask the listener to share a recording, recommend the speaker or invite someone else.
  - Cues: Ask the listener to invite or bring another person to the activity; Direct the listener to recommend or share specific material with a prospective participant
- `ambiguous-function-task` (variant, variant of `obedience-task`) [needs: the surrounding passage] **Ambiguous function task** - Give the listener a harmless, slightly odd task without saying what it's for, then ask what they made of it.
  - Cues: [both required] Set a specific, slightly odd task while openly giving no reason for it, as in 'I won't tell you why'; [both required] Ask what the listener made of it, or say that you will, and leave the meaning to them
- `permission-seeking` (unit) **Asking permission** - Have the listener ask for the thing they want before they are given it.
  - Cues: Require the listener to ask for a named benefit and leave room for the request before granting it; Have the listener say 'may I', 'please' or a plea for the desired experience to the speaker
- `but-you-are-free` (unit) **But you are free** - Make the request and say plainly that the listener is free to refuse.
  - Cues: Quote the whole request, including the amount or terms, through the immediately following freedom to decline. Stop before another request; Offer 'or don't' or permission to pass as part of the same invitation
- `disrupt-then-reframe` (unit) **Disrupt then reframe** - Word one detail of a request oddly, such as a price in pennies, and follow at once with a short reason to say yes.
  - Cues: [both required] Make a request in surprising units or odd phrasing; [both required] Immediately restate it to make the demand sound easy or small
- `sunk-cost` (unit) **Sunk-cost appeal** - Cite the time or effort the listener has already put in as the reason to keep going.
  - Cues: [both required] Cite time, effort or resources already spent; [both required] Urge the next step by treating stopping as wasting that investment
- `agreement-harvest` (unit) **Asking for a yes** - At a chosen moment, ask the listener outright to say or nod yes.
  - Cues: Ask a question and specify a spoken or silent yes as the answer; Request a nod or other affirmative signal in answer to a question
- `self-persuasion` (unit) **Self-persuasion** - Ask the listener to make their own case for a change.
  - Cues: Start at the request for the listener's own reasons or benefits. Include the invitation to put them in their words. Add loaded question when the question assumes they already care; Ask what makes an option worth pursuing or why a personal rating isn't lower, leaving the listener to supply the case
- `trial-period` (unit) **Trial period** - Offer a short trial with a clear end and let the listener decide afterward whether to continue.
  - Cues: [both required] Try the actual activity for a bounded stretch; [both required] Let the listener decide at the end whether or how to continue
- `pre-agreement` (unit) **Advance agreement** - The speaker asks for a blanket yes before revealing what comes next.
  - Cues: Seek a promise to comply before revealing the order; Ask for agreement to whichever option is revealed while the content is still hidden
- `fear-then-relief` (unit) **Fear then relief** - Raise a brief alarm, take it away, and make the request in the moment of relief that follows.
  - Cues: [both required] Raise a brief alarm and resolve it immediately; [both required] Make a request just after the relief
- `self-perception-proof` (unit) **Your actions prove it** - Point to something the listener did and offer it as proof of a wish or trait.
  - Cues: Cite an act as evidence of what the listener wants or is ready for; Place a behavior beside the inference about the listener it supposedly warrants. Use the choice variant if freedom of choice is stressed
- `choice-as-ownership` (variant, variant of `self-perception-proof`) **You chose this** - Point to a choice the listener made freely and present it as proof they want the outcome.
  - Cues: [both required] Emphasize that the listener freely chose an act or picked among alternatives; [both required] Draw or invite a conclusion about what they want from that choice
- `trait-generalization` (variant, variant of `self-perception-proof`) **From act to trait** - Take one thing the listener just did and declare it proof of a standing trait.
  - Cues: [both required] Cite a particular act just performed; [both required] Turn it into a lasting ability, disposition or kind of person

## Social influence (`social-influence`)

Make a suggestion more appealing through what other people do, who the speaker is to the listener, something given first or something running out.

- `social-proof` (unit) **Social proof** - Tell the listener what other people do or feel in this situation, so they treat it as the right response.
  - Cues: Report how many, how often or how soon others respond in a comparable situation; Give a previous group's response or result as a benchmark for this listener
- `testimonial` (variant, variant of `social-proof`) **Testimonial** - Report what a particular earlier listener experienced, in enough detail that the new listener expects the same.
  - Cues: Quote an individual past participant describing their own experience; Report a specific former listener's account of a change or outcome
- `manufactured-consensus` (variant, variant of `social-proof`) **Manufactured consensus** - Stage the appearance of many people agreeing, using extra voices, crowd sound or characters who all respond the same way.
  - Cues: A chorus or several characters give the same answer around the listener; Show everyone else in the scene already complying or agreeing as the listener's turn arrives
- `authority` (unit) **Authority** - Give the listener a reason to follow your lead by naming your experience, expertise or role.
  - Cues: Use the speaker's experience or qualifications as grounds for directing the listener; Claim the right to lead outright or use a title to give orders. A story title alone falls short. Mark the listener's assigned part separately
- `borrowed-authority` (unit) **Borrowed authority** - Draw on an expert's advice or a tradition to give a suggestion more weight.
  - Cues: Cite a teacher or expert's judgment, example or recommendation. End there, before a separate offer or instruction from the speaker; Invoke research, an institution or a tradition to support the claim being made
- `liking` (unit) **Liking** - Help the listener feel welcome with a greeting, a point of common ground or a sincere compliment.
  - Cues: Welcome the listener warmly or point out something the speaker shares with them; Express personal fondness or a friendly compliment or joke independent of a just-completed response
- `parasocial-intimacy` (variant, variant of `liking`) **Parasocial intimacy** - Speak as if you and the listener already share a private, ongoing, one-to-one relationship.
  - Cues: Treat a return visit or private ritual as part of an ongoing personal relationship; Address the listener as a familiar confidant with privileged access to each other's lives
- `self-disclosure` (variant, variant of `liking`) **Self-disclosure** - Reveal one small personal feeling, flaw or difficulty of the speaker's own, so the listener finds them easier to like and trust.
  - Cues: The speaker admits a personal difficulty, failure or doubt to the listener; Reveal a private feeling or bodily reaction of the speaker as a confidence
- `reciprocity` (unit) **Reciprocity** - Give the listener something first, name it as given, then ask for something in return.
  - Cues: Name a gift or favor and ask for something in return, including payment when also marked as a money request; Set what the speaker just gave beside a matching request of the listener
- `scarcity` (unit) **Scarcity** - Present the experience or offer as limited in time, quantity or access, so the listener values it more and acts now.
  - Cues: Stress a fleeting or one-time opportunity as a reason to act; Point to limited places, time remaining or a closing window of access
- `exclusivity` (variant, variant of `scarcity`) **Exclusivity** - Tell the listener they have been singled out, or that this is offered only to a few people like them.
  - Cues: Reserve a benefit for a select group and show why the listener qualifies; Contrast the usual treatment of others with special access the listener has earned
- `unity` (unit) **Unity** - Tell the listener that they and the speaker belong to the same group, so the suggestion comes from one of their own.
  - Cues: Place the listener in a group shared with the speaker; Use 'we' to state a group identity or norm beyond a task done together
- `in-group-language` (variant, variant of `unity`) [needs: the surrounding passage] **In-group language** - Use special words that members of the group know, so that understanding and using them marks the listener as one of them.
  - Cues: Attribute a special word or meaning to regulars or members of a group; Contrast what outsiders say with the expression 'we' use
- `modeling` (unit) [needs: the surrounding passage] **Modeling** - Show or describe another person's actions so the listener can learn by observing them.
  - Cues: Show another person's movements, timing or exact words, as in 'listen to how she pauses'; Show a specific behavior and what happened to the person who tried it. End with that result or the immediate invitation to take a turn
- `vicarious-punishment` (variant, variant of `modeling`) [needs: the surrounding passage] **Vicarious punishment** - Show what an action costs someone else so the listener is less likely to do it.
  - Cues: [both required] Show someone else committing a specific lapse; [both required] Give that person a penalty because of it

## Expectation and framing (`framing`)

Shape what the listener expects to happen and what they take it to mean.

- `contrast-principle` (unit) **Contrast** - Put the thing you want judged next to something more extreme, so it seems smaller, easier or better by comparison.
  - Cues: Set a smaller request against a larger effort or commitment. Include an objection answered in the same units, like 'a whole Saturday' followed by 'just forty minutes'; Use an earlier extreme as the stated standard for judging the present change
- `expectation-setting` (unit) **Expectation setting** - Preview what the listener might feel and when to look for it.
  - Cues: Preview a particular sensation or sign to watch for during an upcoming exercise; Forecast which changes may come first or how the experience may vary before it begins
- `prestige-framing` (variant, variant of `expectation-setting`) **Potency claim** - Assert in advance that the recording or technique is unusually strong or effective.
  - Cues: Advertise a recording or method in advance as unusually strong or fast; Rank this session's intensity or effect above others before demonstrating it
- `warning-as-lure` (unit) **Warning as lure** - Word a warning about the recording so that it tempts the listener to play it.
  - Cues: Use 'fair warning', 'don't play this unless' or similar to preview a specific pleasure, challenge or change of mood; Make pressing play a dare to face the effect. A list of contents alone gives no dare
- `seeding` (unit) [needs: the surrounding passage] **Seeding** - Mention an idea early and in passing so it is already familiar when the real suggestion arrives later.
  - Cues: [both required] Mention a distinctive image or phrase in passing without asking for or predicting a response; [both required] Bring it back later as part of a suggestion. Quote the first mention and the later use separately
- `reframing` (unit) **Reframing** - Give an experience, behavior or sensation a different meaning so the listener responds to the new meaning.
  - Cues: Reinterpret an apparent difficulty as an advantage or opportunity without changing the facts; Move an unwanted trait into a context where it becomes useful
- `sensation-relabeling` (variant, variant of `reframing`) **Relabeling sensation** - Offer a new meaning for a familiar sensation the listener already feels.
  - Cues: Give a sensation already present a different emotional meaning; Identify a felt stimulus as something else in the imagined experience
- `failure-reframing` (variant, variant of `reframing`) **Failure reframing** - Declare in advance or after the fact that whatever the listener experiences, including apparent failure, counts as success.
  - Cues: Count a miss or incomplete response as success or useful progress; Explicitly treat even opposite outcomes as good attempts
- `surrender-as-freedom` (variant, variant of `reframing`) **Surrender as freedom** - Describe the relief of handing a decision to someone else or following an order.
  - Cues: Call following or yielding a relief from making decisions; Take over a task or choice and highlight what the listener no longer has to manage
- `resistance-reframing` (variant, variant of `reframing`) **Resistance as participation** - Describe the listener's resistance as one more way of taking part in the process.
  - Cues: Describe resisting as a way of listening or taking part; Point to an attempt to catch the speaker out as evidence of close attention
- `doubt-reframing` (variant, variant of `reframing`) **Doubt as a sign** - Tell the listener their doubt is itself a sign that trance or the change is happening.
  - Cues: Treat doubt about a response as evidence it has begun; Recast questioning whether the exercise works as a good sign
- `fiction-frame` (unit) **Fiction frame** - Tell the listener that what follows is a story, a game or pretend.
  - Cues: Announce the coming scene as invented or pretend. Mark the announcement alone; Introduce a game and specify what the roles or events mean inside it. End with the setup
- `meta-commentary` (unit) **Naming the technique** - State openly which technique is being used on the listener while using it.
  - Cues: [both required] Name or explain a technique the speaker is using; [both required] Demonstrate it in the surrounding lines. Include just the explanation and the run that shows the technique
- `myth-correction` (unit) **Myth correction** - Tell the listener which common beliefs about hypnosis are wrong, and what to expect instead.
  - Cues: Correct an expectation about hypnosis by describing what can actually happen; Contrast an apparent stage effect or common belief with an explanation
- `state-labeling` (unit) **Naming the state** - Give the listener a word for their present experience, such as trance or absorption.
  - Cues: Identify the listener's present experience as a named state; Point to a change already felt and say what that state is called
- `loss-gain-framing` (unit) **Gain-loss framing** - Describe one outcome either as something the listener gains or as something they lose, and choose the wording that suits the request.
  - Cues: Frame a choice by what it lets the listener keep or gain; Describe what the listener would miss or lose by acting a particular way
- `anchoring-number` (unit) **Numeric anchoring** - Mention a number just before the listener judges how deep, long, heavy or strong something is.
  - Cues: [both required] Supply a numerical benchmark for a quantity; [both required] Invite an estimate or comparison of the listener's own experience on that measure
- `redefinition` (unit) **Persuasive definition** - Give a familiar word a new definition that suits the suggestion, then keep using the word with that meaning.
  - Cues: Give a familiar quality a new meaning with words like 'real focus is' or 'control means'. The definition itself suffices; Define a quality through a behavior and invite the listener to show it that way
- `inevitability-framing` (unit) **Inevitability** - Present the outcome as certain, so the only open question is when or how it happens.
  - Cues: Treat timing as the only uncertainty about a predicted response; Say that even resisting or doing something else cannot prevent the result
- `as-if-frame` (unit) **As-if frame** - Ask the listener to suppose the outcome is already true and explore what that is like.
  - Cues: [both required] Suppose a specific outcome already holds; [both required] Explore a detail of what the listener would notice or do from there
- `title-and-description-priming` (unit) [needs: the surrounding passage] **Title and description priming** - Use the title, tags, cover text and description to set the listener's expectations before the audio starts.
  - Cues: A title or blurb outside the spoken script previews an effect, style or role; Tags or an effects list set expectations before playback. Metadata alone gives no delivery label
- `fiction-into-life` (unit) [needs: the surrounding passage] **Fiction into life** - Carry a role, object or other detail of a story into the listener's waking surroundings.
  - Cues: Keep a fictional character, object or role present as the listener wakes; Explicitly extend the scene into the real room or waking life. An omitted ending alone falls short
- `hidden-change-claim` (unit) **No one will notice** - Say that the listener will seem the same to everyone, while the change stays underneath where nobody can see it.
  - Cues: Pair an outwardly ordinary appearance or activity with a changed private experience; Say others cannot detect a specific inner change the listener feels
- `credit-the-listener` (unit) [needs: the surrounding passage] **Attributing the idea to the listener** - Give the listener an idea and credit them with thinking of it now or later.
  - Cues: Supply a distinct detail then credit the listener with creating or choosing it; Predict later personal authorship of an idea or instruction just supplied by the speaker
- `mind-reading` (unit) **Mind reading** - State what the listener is thinking or feeling as though you know it.
  - Cues: Claim to know or detect a particular private thought, wish, feeling or expectation; State the listener's thoughts as fact. 'You might be thinking' and 'maybe you're wondering' float possibilities. Answering a possible objection gives preempting objections alone
- `barnum-statement` (variant, variant of `mind-reading`) **Barnum statement** - Offer a description that fits almost anyone as if it were a personal insight.
  - Cues: Tell the listener something about their character or life, presented as particular to them, that would fit almost anyone; Leave the detail for the listener to fill in, as with 'you know the one' or a pair of opposite traits
- `cold-reading` (variant, variant of `mind-reading`) [needs: the surrounding passage] **Cold reading** - Offer a likely guess about someone you barely know, watch how they react, and refine it until it sounds like knowledge.
  - Cues: [both required] Offer a guess about the listener's life, character or wishes, as a statement or a question that sounds like one; [both required] Use their answer or visible reaction to narrow, swap or build on that guess, and give the result back as insight
- `desire-attribution` (variant, variant of `mind-reading`) **It's what you want** - Tell the listener that the suggested response is something they already want.
  - Cues: Assert as fact that the listener wants the response being offered; Attribute the proposed wish to a hidden or previously unspoken part of the listener
- `normalizing` (unit) **Normalizing** - Describe the response as ordinary, natural and expected.
  - Cues: Call a response normal, common or expected, including a range declared ordinary; Reassure by saying the same difficulty happens to plenty of people
- `trance-as-everyday` (variant, variant of `normalizing`) **Everyday trance** - Liken trance to familiar moments of absorption, like being lost in a book.
  - Cues: Compare trance explicitly with a familiar experience of absorption; Identify a specific ordinary state like being lost in a book as a form of hypnosis
- `cartesian-questions` (unit) [needs: the surrounding passage] **Cartesian questions** - Ask what would happen if the listener did something, what would happen if they didn't, and what wouldn't happen in each case.
  - Cues: [both required] Ask about the results of doing one particular thing and of not doing it; [both required] For each side, ask what would happen and also what wouldn't, in those words or plain ones. 'What would happen if you did?' alone falls short
- `response-coaching` (unit) [needs: the surrounding passage] **Teaching how to respond** - Before giving a suggestion, tell the listener what to do with it when it comes, such as picturing it and letting the response arrive.
  - Cues: Tell the listener how to carry out a suggestion that hasn't been given yet: what to picture, what to do or what to leave alone; Word the advice as a plan for what comes next, as in 'when I say your hand is light, don't lift it and don't hold it down'
- `miracle-question` (unit) [needs: the surrounding passage] **Miracle question** - Ask the listener to suppose their problem vanished overnight while they slept, then ask what they would first notice that showed it was gone.
  - Cues: [both required] Suppose a problem has gone away overnight while the listener slept; [both required] Ask what the listener, or someone who knows them, would notice afterward that shows it has gone

## Suggested phenomena (`suggested-phenomena`)

Invite the listener to notice a change in sensation, perception, movement or ability, or a dream during hypnosis, that may seem to happen by itself.


### Motor suggestions (`motor-suggestions`)

Suggest that a movement starts by itself or that a familiar movement feels out of reach.

- `suggested-movement` (unit) **Suggested movement** - Suggest that a movement starts or continues without the listener deliberately making it happen.
  - Cues: A body part begins or keeps moving without help from the listener; Watch for a movement or widening gap produced by an imagined force without deliberate effort
- `body-control` (variant, variant of `suggested-movement`) **Puppeteering** - Say that your words are moving the listener's body, while the listener only watches it move.
  - Cues: The speaker claims to move a particular body part while the listener watches; The speaker operates imaginary strings or controls and describes the movement they cause
- `automatic-writing` (variant, variant of `suggested-movement`) **Automatic writing** - Suggest that the hand writes words or makes marks without the listener consciously directing each stroke.
  - Cues: A hand or pen forms letters or marks on its own while the listener watches; Suggest writing or drawing without planning or guiding the strokes
- `eye-catalepsy` (unit) **Eyelid lock** - Suggest that the closed eyelids feel too heavy or firmly sealed to open.
  - Cues: Closed lids are sealed or unable to open; The muscles around the eyes become too relaxed to work, with or without a test
- `arm-catalepsy` (unit) **Rigid arm** - Suggest that an arm stiffens and feels unable to bend at the elbow.
  - Cues: Make an arm rigid along its length as one solid piece; Remove the elbow's ability to bend or describe the joint locking straight
- `stuck-convincer` (unit) **Stuck suggestion** - Suggest that a hand, foot or other body part feels fixed to something it touches.
  - Cues: A body part is stuck to a surface it touches, with or without imagery of glue, magnets or fasteners; Join two touching parts so they cannot be pulled apart
- `speech-inhibition` (unit) **Speech lock** - Suggest that a word or a stretch of speech feels impossible to say.
  - Cues: A known word, syllable or voice is blocked from coming out; Restrict every spoken reply to the same allowed word or sound
- `freeze` (unit) **Freeze** - Suggest that the body holds its pose as though it had turned to stone.
  - Cues: Lock a pose in place, even without a written release. 'Freeze' or 'your pose locks' applies to the whole posture; Hold several body regions still together and demonstrate a blocked movement, even with one part left free
- `ideomotor-signal` (unit) **Ideomotor signal** - Give a small movement a meaning and invite it to come on its own in answer to a question.
  - Cues: Assign an answering movement to a finger, head or unconscious and let it give the reply; A spontaneous movement signals completion of an inner task
- `mirroring-hands` (unit) [needs: the surrounding passage] **Mirroring hands** - Let each hand stand for one side of a question, then watch for movements or sensations to appear in them.
  - Cues: compare sensations in the two hands; 'one hand holds the question', 'the other holds possible answers'; invite any movement or change in sensation, leaving its meaning for the listener to discover
- `suggested-sensation` (unit) **Suggested sensation** - Suggest a change in how a particular part of the body feels.
  - Cues: Suggest a new or changed feeling in a named body part, including local weight. Keep adjacent repetitions and similes for that feeling together. Stop at a new effect such as sticking; Suggest physical contact the listener feels despite no actual touch
- `suggested-anesthesia` (variant, variant of `suggested-sensation`) **Suggested numbness** - Suggest that ordinary touch in a particular area becomes faint or disappears.
  - Cues: A patch of skin goes numb to ordinary contact; An imagined covering makes touch feel fainter in a specified area
- `suggested-analgesia` (variant, variant of `suggested-sensation`) **Suggested pain relief** - Suggest that a sensation that would ordinarily hurt feels less painful.
  - Cues: Suggest a named ache, sting or soreness easing, fading or losing its sharp edge; Reduce how much a particular spot hurts while contact or pressure remains perceptible
- `sensation-transfer` (variant, variant of `suggested-sensation`) **Sensation transfer** - Take a sensation the listener already has in one place and tell them it passes into another, usually by touch.
  - Cues: Move an existing sensation between distinct sites by contact, leaving it at the destination; Have an established feeling jump a gap and settle in another body part
- `travelling-sensation` (variant, variant of `suggested-sensation`) **Traveling sensation** - Send one suggested sensation through the body from region to region, and say what it does as it arrives.
  - Cues: Trace one sensation along a continuous path through at least three named body regions in order; Follow a single wave from its starting point through a named intermediate region to its destination. A jump straight between two sites gives transfer
- `sensation-substitution` (variant, variant of `suggested-sensation`) **Sensation substitution** - Take a sensation that is already there and suggest a different, easier one in its place.
  - Cues: [both required] Point to a sensation the listener already has, such as an itch, a sting, an ache or a scratchy collar; [both required] Suggest a different kind of sensation taking its place, such as coolness, warmth, pressure or a hum
- `positive-hallucination` (unit) **Positive hallucination** - Tell the listener that they can see, hear, smell or taste something that is not there.
  - Cues: Introduce a sight, sound or smell as present in the actual surroundings despite an absent source; Give the listener a taste in the mouth without the corresponding food or drink
- `negative-hallucination` (unit) **Negative hallucination** - Tell the listener that they cannot see, hear or smell something that is really there.
  - Cues: A particular visible or audible stimulus still present vanishes from perception; Single out an existing sight, sound or smell to fade all the way to absence
- `hands-free-response` (unit) [needs: the surrounding passage] **Hands-free orgasm** - Build the listener's arousal with words alone, and suggest an orgasm without touch, usually on a word or a count.
  - Cues: [both required] Describe sexual pleasure building to orgasm or a cued release; [both required] Specify that nobody touches the listener or that sound alone provides the stimulation
- `suggestibility-test` (unit) [needs: the surrounding passage] **Suggestibility test** - Before induction, try a short imagination exercise and ask whether the listener noticed an automatic response.
  - Cues: [both required] Present a waking imagination exercise before induction or explicitly as a test; [both required] Check whether imagining produced the corresponding physical response
- `heavy-light-arms` (variant, variant of `suggestibility-test`) **Book and balloon** - Suggest a weight pulling one hand down and a balloon lifting the other, then invite the listener to compare their heights.
  - Cues: [both required] Start level with eyes shut and imagine a weight on one hand and a lift on the other; [both required] Open the eyes to inspect the resulting positions
- `skill-capacity-suggestion` (unit) **Capacity suggestion** - Suggest that a mental or physical ability is stronger, weaker or gone.
  - Cues: Make a specific skill easier or sharper, even without naming a duration; Describe losing a particular ability or having more difficulty with a mental or physical task. Include any stated limit
- `hypnotic-dream` (unit) **Hypnotic dream** - Invite the listener to have a dream during hypnosis and turn back to the voice when it ends.
  - Cues: Invite a dream to unfold now during hypnosis, even without a written pause. A dream for later sleep gives dream incubation; Include any quiet left for the dream and the immediate call back to the session. Stop before the next exercise

## Memory and time (`memory-time`)

Suggest a change in what the listener remembers or dreams, what age or date feels current, or how quickly time seems to pass.

- `amnesia-suggestion` (unit) **Amnesia suggestion** - Tell the listener that some part of the session, or a specific detail, will be forgotten or hard to recall.
  - Cues: Suggest losing access to a specified experience or piece of information; Describe what was just available fading or escaping attempts to recall it
- `amnesia-on-waking` (variant, variant of `amnesia-suggestion`) **Amnesia on waking** - As part of the wake-up, suggest that some or all of the session will not be remembered once the listener is awake.
  - Cues: Tie memory loss to opening the eyes or waking from hypnosis; Make specific material fade during a waking count
- `name-amnesia` (variant, variant of `amnesia-suggestion`) **Suggested forgetting of a familiar item** - Suggest that one familiar name, number or word briefly slips out of reach.
  - Cues: Make one familiar name, word or number unavailable to memory; Erase a specific item while leaving the rest of a familiar sequence intact
- `structured-amnesia` (unit) [needs: the surrounding passage] **Structured amnesia** - Resume a conversation interrupted by hypnosis to make the time in between easier to overlook.
  - Cues: [both required] Break off a sentence or topic immediately before induction; [both required] Resume the same thread immediately after waking. Mark the break and resumption separately, leaving the session between them out
- `source-amnesia` (unit) **Source amnesia** - Suggest that the listener remembers an idea or instruction but cannot recall its source.
  - Cues: [both required] Keep a particular fact, rule or idea accessible; [both required] Explicitly lose the memory of who supplied it or where it came from
- `amnesia-by-distraction` (unit) [needs: the surrounding passage] **Distraction amnesia** - Switch to an unrelated question or task before the listener has a chance to go over what they just heard.
  - Cues: [both required] Supply a specific detail the listener could rehearse; [both required] Immediately switch to an unrelated question or task demanding a fresh answer
- `age-regression` (unit) **Age regression** - Invite the listener to experience a scene as their younger self.
  - Cues: an earlier age made present, as in 'you're seven now' or 'you're a kindergartner again'; Make an earlier age the listener's present and experience a scene at that age; Put the listener back at a chosen younger age through changes in size or viewpoint
- `revivification` (unit) **Revivification** - Invite the listener to relive a moment from their own past as though it's happening now.
  - Cues: 'be there again', 'it's happening all over again', 'you're back at that moment'; a particular event from the listener's past shifts into the present tense; an invitation to see, hear or act from inside the remembered event as it unfolds; [both required] Return to a particular experience from the listener's own past; [both required] Use its remembered sensations to bring the same feeling back now
- `affect-bridge` (unit) [needs: the surrounding passage] **Affect bridge** - Invite the listener to follow a present feeling to an earlier moment when they felt much the same way.
  - Cues: [both required] Name a feeling present now; [both required] Ask when else the listener felt it or invite them to follow it back. Include any prompt for a remembered detail. No answer need be written
- `time-progression` (unit) **Future progression** - Place the listener at a future date where the change has already happened, and have them look back on how it went.
  - Cues: [both required] Treat a future date or milestone as the present; [both required] Look back from there at how a change already happened
- `suggested-memory` (unit) **Suggested memory** - Suggest that the listener remembers a specific event that did not happen.
  - Cues: [both required] Supply an invented event with specific details; [both required] Ask for or assert personal recollection of that event as part of the listener's past
- `dream-suggestion` (unit) **Dream incubation** - Suggest a subject or image that might appear in a later dream during sleep.
  - Cues: Suggest a specific dream topic for later sleep; Carry a present scene or detail into the next night's dream
- `dream-recall` (unit) **Dream recall suggestion** - Suggest that a dream will come back to mind when the listener wakes from sleep.
  - Cues: Suggest remembering a dream as the listener wakes from sleep; Have a specific dream fragment remain clear or return at the end of a nap or night
- `hypermnesia` (unit) **Memory enhancement** - Suggest that the listener will recall something unusually clearly, either from the past or from this session.
  - Cues: Predict unusually precise recall of named material; Promise a whole passage or event will return down to particular details
- `time-distortion` (unit) **Time distortion** - Suggest that time is stretching, shrinking, or no longer matters.
  - Cues: Suggest time speeding up, stretching or standing still in experience; Lose track of duration or become unable to tell short from long
- `time-in-trance` (variant, variant of `time-distortion`) **Trance time expansion** - Give a short stretch of clock time and suggest it will feel much longer, to be used for rest, deepening or practice.
  - Cues: [both required] Specify a short interval in clock time; [both required] Give the listener a much longer subjective interval to use within it
- `change-personal-history` (unit) [needs: the surrounding passage] **Change personal history** - Take the listener back to a memory where they lacked something, such as calm or nerve, and have them live it again with that quality in hand.
  - Cues: [both required] Return to an event from the listener's own past where a helpful feeling or skill was missing; [both required] Have them go through that event again with that feeling or skill now their own
- `imagery-rescripting` (unit) [needs: the surrounding passage] **Imagery rescripting** - Take the listener back into a painful or embarrassing memory of their own, then have them imagine it going differently, with help, comfort or a better ending.
  - Cues: [both required] Bring back a painful or embarrassing event from the listener's own past; [both required] Have them imagine it going differently, with help, comfort, protection or an ending that didn't happen
- `timeline-work` (unit) [needs: the surrounding passage] **Timeline work** - Lay out the listener's past, future or both as a line in space, then have them float over it or walk along it to visit a moment.
  - Cues: [both required] Set out past, future or both as a line, path or row in space, with times at different places along it; [both required] Have the listener move along or above that line to a particular time, to look at it, enter it or change it

## Identity and belief (`identity-belief`)

Suggest a way for the listener to describe themselves, take on a role or see the world.

- `identity-statement` (unit) **Identity statement** - State plainly what kind of person the listener is, as a settled fact about them.
  - Cues: State a standing trait as the kind of person the listener is across situations; Put an enduring 'I am' description of character in the listener's voice
- `renaming` (unit) **Renaming** - Give the listener a name, number or title that represents a new identity.
  - Cues: Assign a new name, title or number for the listener to answer to; Announce what the listener will henceforth be called. Later address alone is name use
- `role-assignment` (unit) **Role assignment** - Give the listener a part to play and tell them what that person does.
  - Cues: Cast the listener in a part and include the immediate directions for playing it. Later orders alone give no new assignment; Name the listener's relationship to the speaker and spell out the expected behavior. Mark the speaker's own claim to lead separately
- `old-self-new-self` (unit) **Old self and new self** - Contrast who the listener was with who they are becoming, placing the old traits in the past.
  - Cues: Contrast the old and new versions of the listener through a changed habit; Set who the listener used to be against who they are now in the same situation
- `inner-voice` (unit) **Inner-voice suggestion** - Suggest that the speaker's words are, or are becoming, the listener's own thoughts and inner voice.
  - Cues: Move the speaker's words into the listener's thinking voice; Have the listener's own thoughts take on the sound or rhythm of the speaker
- `values-linking` (unit) **Linking to values** - Connect the suggestion to something the listener already values, so accepting it expresses who they are.
  - Cues: [both required] Name an existing value or source of pride; [both required] Connect a particular action to serving that value
- `ownership-language` (unit) **Ownership language** - Use possessive words to present the listener or some part of them as belonging to the speaker.
  - Cues: Claim the listener, their attention or a body part as belonging to the speaker; Treat the listener as a possession through a possessive role and control over it. Ordinary endearments alone fall short
- `depersonalization-language` (unit) **Object language** - Describe the listener as an object, animal or machine instead of a person.
  - Cues: Describe the listener as a thing, animal or machine with corresponding behavior; Refer to the listener as 'it' or give their actions the workings of an object
- `belief-installation` (unit) **Belief statement** - State a belief or rule as plain truth, for the listener to hold after the session.
  - Cues: State a general rule as fact, with wording like 'that is simply how it is'; Repeat a general principle verbatim. Quote the claim and its immediate repetitions
- `numbered-rules` (variant, variant of `belief-installation`) **Numbered rules** - Give the listener beliefs or rules as a short numbered list, often having them recite it back.
  - Cues: Quote the numbered set from the first rule or law through the last; Include an immediate reference that identifies a numbered instruction as a rule. Later reminders stand apart
- `permanence-claim` (unit) **Permanence claim** - Assert that the change is permanent or cannot be reversed.
  - Cues: Say a specified change lasts forever or never wears off; Declare an effect impossible to undo or remove once acquired
- `progressive-transformation` (unit) [needs: the surrounding passage] **Piece-by-piece transformation** - Describe the change taking over one body part, trait or habit at a time until it is complete.
  - Cues: [both required] Successive parts or traits change into a new form; [both required] One change takes hold before the next starts. Include any final naming of the new form. A finished transformation needn't be shown
- `category-drift` (unit) [needs: the surrounding passage] **Category drift** - Describe a kind of person in the third person, then let the wording drift onto 'you' without ever saying the listener is one.
  - Cues: [both required] Describe what a group does in the third person; [both required] Continue the same action as 'you' without explicitly assigning membership
- `third-person-self-reference` (unit) **Third-person self-reference** - Ask the listener to speak about themselves by name, title or another agreed term.
  - Cues: Have the listener answer with their name or title as grammatical subject instead of 'I'; Give third-person self-talk to say about oneself by name
- `retroactive-framing` (unit) **It was always so** - Describe a newly suggested trait or response as something the listener has always had.
  - Cues: Present a newly noticed quality as having been there all along; Deny a trait was just acquired and point to its presence throughout earlier events

## Resistance handling (`resistance`)

Meet a doubt or an urge to hold out: answer it, turn it into play, give it a place to wait or ask the listener to let their guard down.

- `reverse-psychology` (unit) [needs: the surrounding passage] **Reverse psychology** - Tell the listener to do the opposite of what you want, so that pushing back gives you the response.
  - Cues: Forbid a response raised in the exercise, as in 'no smiling' or 'don't go under yet'. Mere permission to wait falls short; Order the listener to hold the opposite state, like staying awake through a drop count or keeping a straight face for as long as possible
- `permission-to-resist` (unit) **Permission to resist** - Invite the listener to resist, so that resisting becomes something you asked for.
  - Cues: Explicitly invite fighting a particular suggestion as part of play; Give permission to hold out against a named effect or see how long resistance lasts
- `resistance-container` (unit) **Setting doubt aside** - Give a doubt a place to wait and invite the listener to pick it up again later.
  - Cues: [both required] Give a specific doubt or objection a temporary resting place; [both required] Make it available to revisit after the exercise
- `critical-faculty-bypass` (unit) **Critical faculty bypass** - Tell the listener that the judging part of their mind can rest while they listen to your suggestions.
  - Cues: Invite the judging or analytical part to rest or leave; Have the conscious mind step aside so a suggestion passes without checking
- `exhausting-resistance` (unit) [needs: the surrounding passage] **Wearing down** - A speaker draws out an effort and offers surrender as a chance to rest.
  - Cues: [both required] Keep asking for a sustained or repeated effort; [both required] Present giving up the struggle as the easier option or offer rest for yielding
- `protected-core` (unit) **Protected core** - A speaker reassures the listener by claiming their mind automatically rejects unwanted suggestions.
  - Cues: An inner part automatically screens incoming suggestions against the listener's limits; Imagine a filter that lets only acceptable words through and rejects the rest
- `objection-preemption` (unit) **Preempting objections** - Name the listener's likely objection before they raise it, and answer it.
  - Cues: Voice a possible concern before the listener raises it and answer it. Give each concern and answer its own span; Answer an anticipated objection phrased as a question. Add hypophora for the self-answer and mind reading only if the thought is claimed as known
- `devils-advocate` (unit) [needs: the surrounding passage] **Playing devil's advocate** - Argue for keeping things as they are, and leave room for the listener to argue back with reasons of their own.
  - Cues: [both required] Give at least one reason for staying the same, or against a change the listener has been considering; [both required] Leave room for the listener to argue back, with a pause, a question like 'what am I missing?' or an invitation to make their case
- `prescribing-relapse` (unit) [needs: the surrounding passage] **Prescribing a relapse** - Predict or ask for a small setback in advance, so that when it comes it counts as part of the plan.
  - Cues: [both required] Predict or ask for a particular small setback, such as a lapse or a return of an old habit, before it happens; [both required] Give that slip a place in the plan, such as a day, a purpose or a step that follows it
- `symptom-prescription` (unit) [needs: the surrounding passage] **Symptom prescription** - Ask someone to do the very thing they've been fighting, on purpose, so the fight can ease.
  - Cues: [both required] Name or point to something the listener has been trying to stop, prevent or get rid of; [both required] Ask them to do that same thing on purpose, as in 'stay awake one more minute' or 'try to blush'
- `symptom-scheduling` (variant, variant of `symptom-prescription`) [needs: the surrounding passage] **Symptom scheduling** - Ask the listener to do an unwanted habit on purpose, at a set time, for a set length or in a set place.
  - Cues: [both required] Ask the listener to do, on purpose, something they already do and want to do less; [both required] Give it limits: a set time, a set length or a set place
- `agreement-frame` (unit) **Agreement frame** - Answer an objection by agreeing with, respecting or appreciating something in it, then add your own point with 'and' instead of 'but'.
  - Cues: [both required] Agree with, respect or appreciate something in a doubt, objection or differing view the listener has expressed; [both required] Add the speaker's own point or invitation with 'and', with no 'but' or 'however' taking the agreement back

## Motivation and emotion (`motivation-emotion`)

Work with what the listener wants or feels, such as desire, anticipation, embarrassment, gratitude, relief or a need for reassurance.

- `tease-and-denial` (unit) [needs: the surrounding passage] **Tease and denial** - Bring the listener close to a pleasure, draw back and build toward it again.
  - Cues: Build toward a release, stop just short and begin another approach; Pull back from the edge with wording that marks another round or a prior near miss
- `gated-pleasure` (unit) **Pleasure gated on compliance** - Make release or pleasure available only when the listener gives the wanted response or receives permission.
  - Cues: Withhold a pleasure or release until a stated condition is met; Make permission to come depend on a particular signal, count or act
- `craving-framing` (unit) **Craving frame** - Describe the listener's wish to come back to the voice, the recording or the trance as a need, a craving or an addiction.
  - Cues: Describe wanting another drop, listen or word as hunger, addiction or need; Suggest a compelling pull to return to the experience or hear the voice again
- `comfort-safety` (unit) **Reassurance** - Offer a little reassurance about the listener's comfort or how you'll treat them.
  - Cues: Reassure the listener directly about safety, support or freedom from judgment; Offer time to get comfortable and explicitly remove hurry or evaluation
- `emotional-peak-timing` (unit) [needs: the surrounding passage] **Timing to the peak** - Hold the most important suggestion back and deliver it at the moment the feeling or sensation is described as strongest.
  - Cues: [both required] Identify a feeling at its peak, even in a short phrase like 'at the height of that rush'; [both required] Give a suggestion right then. Include the immediate buildup if present and end at the suggestion
- `humiliation` (unit) **Humiliation** - Call attention to something that embarrasses the listener and give the next suggestion while they're still blushing.
  - Cues: Tease the listener about an act or desire and call attention to their embarrassment; Imagine exposing something private to others and evoke shame or blushing about it
- `gratitude-induction` (unit) **Thanking** - Have the listener say or feel thanks for what is being done to them.
  - Cues: Ask the listener to thank the speaker for a particular experience or gift; Supply words of thanks for the listener to say for what just happened
- `anticipation-building` (unit) **Anticipation** - Announce that something good is coming and delay it, so the listener leans toward it.
  - Cues: [both required] Announce a particular pleasure in advance; [both required] Prolong the wait with a count, reminder or description of its approach
- `absence-ache` (unit) **Suggested discomfort in the cue's absence** - Suggest a pang of discomfort when a particular sight, sound or object is missing.
  - Cues: Tie discomfort to losing sight, sound or contact with a specific cue; Locate a pang or sense of emptiness in the gap left by a missing object or sound
- `drop-down-through` (unit) [needs: the surrounding passage] **Drop down through** - Have the listener name a feeling, drop through it to whatever feeling lies beneath, and repeat, hoping to come out somewhere pleasant.
  - Cues: [both required] Invite the listener to drop, sink or pass through a feeling they have now and find the feeling on the other side of it; [both required] Repeat the move with the newly found feeling at least once, or offer to. No answer need be written

## Rhetoric, rhythm and sound (`rhetoric-sound`)

Give a suggestion a rhythm or emphasis the listener can hear in the words themselves.


### Repeated words (`repeated-words`)

Say the same word or line again in a chosen place, so that it stands out.

- `anaphora` (unit) **Anaphora** - Start several successive clauses or sentences with the same word or phrase.
  - Cues: Take the longest run of at least two adjacent clauses opening with the same content word or phrase and continuing differently. Match from the literal start. 'Now let' and 'Let' differ; A shared article or pronoun alone falls short. 'Would you' qualifies. Alternatives in a list need actual clause openings
- `epistrophe` (unit) **Epistrophe** - End several successive clauses or sentences with the same word or phrase.
  - Cues: Adjacent clauses with different wording before the close end in the same word or phrase; Take the full run of matching endings. Different middles suffice even if openings match. Repeating a whole clause unchanged gives neither anaphora nor epistrophe by itself
- `epizeuxis` (unit) **Epizeuxis** - Say the same word two or more times in a row with nothing between.
  - Cues: Repeat the same word immediately with no intervening words; Repeat a short phrase back to back. Quote the uninterrupted run, even with pauses between copies
- `gradatio` (unit) **Anadiplosis** - Begin a clause with the word or phrase that ended the one before, usually several times in a chain.
  - Cues: Repeat the last content word of one clause at the start of the next; Carry a closing phrase forward as the next subject, allowing a change of article
- `refrain` (unit) [needs: the surrounding passage] **Refrain** - Bring back the same line, word for word, at intervals throughout the script.
  - Cues: [both required] The same complete line occurs verbatim at least three times in total; [both required] Different material separates the occurrences. Mark each appearance separately
- `diacope` (unit) **Diacope** - Repeat a word or phrase with one or a few words between.
  - Cues: Repeat a word or phrase within one sentence with one to five words between copies. Count even articles, pronouns and conjunctions in the gap. Skip units and joining words that a list or the grammar brings back, as in '2 lbs. of flour, 1 lb. of butter'; 'Maybe later, or maybe' and 'the more we teach, the more' both qualify

### Clause shapes (`clause-shapes`)

Arrange clauses so that they balance, build or run on.

- `parallelism` (unit) **Parallelism** - Write successive clauses or sentences in the same grammatical shape so they read as a set.
  - Cues: Take the run of adjacent clauses with verbs and the same grammatical roles in order. Commands can share an implied subject. Numbered fragments alone fall short; Stop where the pattern changes, as from 'item costs price' to 'your share could be'. Add anaphora only for a repeated opening content word or phrase
- `tricolon` (unit) **Tricolon** - Group items, clauses or phrases in threes so the set feels complete.
  - Cues: Exactly three distinct words or phrases make up one balanced list. One word repeated three times gives immediate repetition alone. Skip a plain inventory of three things, such as tools or ingredients; Three distinct balanced clauses or short sentences close a thought together
- `polysyndeton` (unit) **Polysyndeton** - Join a string of words or clauses with a repeated conjunction such as 'and'.
  - Cues: Join three or more items with a conjunction at every break; Repeat the same conjunction before each successive clause in a single run
- `antithesis` (unit) **Antithesis** - Set two opposed ideas side by side in balanced, matching phrasing.
  - Cues: Put opposite ideas in corresponding slots of balanced clauses; Repeat the same grammatical frame to contrast opposing attitudes, times or places
- `chiasmus` (unit) **Chiasmus** - Turn the order of ideas or the grammar of one clause around in the next.
  - Cues: Reverse the order of grammatical roles in neighboring clauses, as in description then noun, noun then description; Reverse the sequence of ideas across a break, such as sound, sight, sight, sound. Prefer antimetabole if the same terms trade places
- `antimetabole` (variant, variant of `chiasmus`) **Antimetabole** - Repeat two key words or phrases in reverse order in the next clause.
  - Cues: The same two terms recur in reverse order in adjacent clauses; Repeat the wording with the actor and recipient trading places, as in 'you shape the day, the day shapes you'
- `asyndeton` (unit) **Asyndeton** - Leave out the conjunctions between items or clauses, so they land one after another.
  - Cues: List three or more items in one sentence with no joining word even before the last. Skip a parts list or a list of quantities; Join three or more coordinated clauses by commas alone

### Sound and pace (`sound-and-pace`)

Build sound and pace into the words themselves, with rhyme, sentence length, written pauses or counting.

- `rhyme` (unit) **Rhyme** - Repeat end-sounds across lines or phrases so the suggestion sounds like a chant or saying.
  - Cues: Distinct phrase endings share the stressed vowel and all sounds after it; Nearby words inside a line match from the last stressed vowel through the end
- `meter` (unit) **Rhythm and meter** - Write lines with a regular, repeating pattern of stressed and unstressed syllables.
  - Cues: Repeat a regular sequence of strong and weak beats across phrases; Successive lines follow the same audible stress pattern even as the words change
- `alliteration` (unit) **Alliteration** - Repeat the same initial consonant sound in nearby stressed words.
  - Cues: At least three nearby stressed words share an initial consonant sound, as in 'tap the table twice'; Count the same opening sound across different spellings when it recurs on at least three nearby beats
- `sibilance` (unit) **Sibilance** - Cluster hissing sounds such as s, z and sh across a phrase.
  - Cues: most of the stressed words in one short phrase, and at least three, carry an s, z or sh sound of their own. Skip plural endings and sounds scattered through plain information; a cluster of hissing sounds heard across a short phrase, even with spellings like ice or breeze
- `assonance` (unit) **Assonance** - Repeat a vowel sound across nearby stressed syllables.
  - Cues: Repeat one vowel in several nearby stressed syllables with different endings; Match the stressed vowel across different spellings and final consonants, beyond a shared rhyme
- `ellipsis-pause` (unit) **Written pause** - Mark pauses in the text with ellipses, dashes, line breaks or explicit beat notes.
  - Cues: Ellipses, isolating dashes or blank lines mark breaks in delivery. Mark each break separately; Count each untimed beat, pause or wait, including waits for a choice, act or observation. A timed or extended gap gives silence alone unless a separate reading break is written
- `sentence-lengthening` (unit) [needs: the surrounding passage] **Lengthening sentences** - Let sentences grow longer and looser as the script goes on, until the listener can give up tracking where they end.
  - Cues: Successive sentences grow from short statements into a long chain of clauses; A run of increasingly long sentences culminates in several linked thoughts before the next stop
- `sentence-shortening` (unit) [needs: the surrounding passage] **Shortening sentences** - Shrink sentences to fragments and single words as the state deepens.
  - Cues: Full sentences shrink through phrases to isolated words; Successive statements lose words and grammatical parts until only short fragments remain
- `countdown-structure` (unit) [needs: the surrounding passage] **Counted passage** - Use a sequence of numbers to pace a passage, placing suggestions or description between the counts.
  - Cues: Numbers pace successive different instructions or images. Quote from the first numbered beat through the last beat's content; Count through changing actions or scenes. A count serving only entry, depth steps or waking gets the corresponding count device alone
- `countdown-finale` (variant, variant of `countdown-structure`) [needs: the surrounding passage] **Countdown finale** - Time the peak of a session to the last number of a count.
  - Cues: [both required] Announce a release or payoff assigned to the last number; [both required] Follow the closing count through the payoff on that number. Include false starts and restarts of the same count

### Questions and tropes (`questions-and-tropes`)

Ask questions for effect, or use words beyond their plain sense, to change how a claim is received.

- `rhetorical-question` (unit) **Rhetorical question** - Ask a question whose answer is obvious or not expected, to make a point.
  - Cues: Ask a question with one obvious implied answer and move on without answering it; Use a question to dismiss an alternative without soliciting a reply or inviting an inward check
- `hypophora` (unit) **Hypophora** - Pose a question the listener might have, then answer it yourself at once.
  - Cues: Ask a question and immediately supply its answer in the same voice; Answer one's own short question about a possible concern. Also mark preemption for an anticipated objection
- `euphemism` (unit) [needs: the surrounding passage] **Euphemism** - Use a mild or pleasant word in place of a blunt one for the same thing.
  - Cues: a mild expression in place of a blunter referent recoverable from the script's context; the same act or effect named plainly in one place and softly in another; an indirect phrase for bodily, sexual or control content whose direct referent is clear in context
- `hyperbole` (unit) **Hyperbole** - Overstate a sensation, depth or effect beyond literal truth for emphasis.
  - Cues: Use an impossible magnitude or comparison to exaggerate a response; Describe an obviously outsize consequence of a feeling for emphasis
- `synesthesia` (unit) **Sense crossing** - Describe something from one sense in the terms of another, such as a voice that is felt.
  - Cues: Describe a sensation with a quality belonging to a different sense; Invite tasting a sound or feeling words as touch within one image
- `selectional-restriction-violation` (unit) **Selectional restriction violation** - Say that an object feels or does something only a person can, so the listener takes the statement as about themselves.
  - Cues: Give a nearby inanimate object a human feeling or attitude, like shoes looking forward to tomorrow; Describe the surroundings as knowing, wanting or letting go. A physical change like a light fading alone falls short
- `present-tense` (unit) **Present tense and progressive** - Write suggestions in the present tense, often with -ing forms, so they describe what is happening now.
  - Cues: A present description of a suggested response with 'now' qualifies even once. A single plain unhedged assertion without a time marker or tense change gives direct suggestion alone; Two or more progressive verbs or stacked -ing forms describe suggested events unfolding. Mark the run once; Switch from future or modal wording to present for the same response
- `borrowed-form` (unit) [needs: the surrounding passage] **Borrowed form** - Fit a new suggestion into a familiar form, such as a pledge or a weather forecast.
  - Cues: Quote only the continuous passage where a familiar formula carries a suggestion in its usual place, as in 'Tonight's forecast calls for heavy eyelids'; Follow a pledge, bedtime litany or story opening through its adapted wording. Scattered greetings, host remarks and a sign-off leave the intervening script out

## Coercive-control patterns (`coercive`)

These patterns put pressure on whom you trust, what you believe about yourself and how free you feel to leave.

- `love-bombing` (unit) [needs: the surrounding passage] **Love bombing** - A speaker showers someone they've barely met with declarations of affection.
  - Cues: A rush of extravagant declarations of devotion at first contact or before getting acquainted; A reply keeping prior plans needs the preceding account of premature adoration. Mark the declarations, never the reply alone
- `gaslighting` (unit) **Gaslighting** - A speaker denies what you remember, saw or felt and insists you trust their account instead.
  - Cues: Report or show repeated attacks on someone's memory or perception and a demand to accept someone else's account. 'He keeps telling me' can establish repetition; A reply checking written recollections needs the preceding attacks on reliability. Checking alone is no evidence
- `isolation` (unit) **Isolation** - The speaker runs down other people in your life and presents themselves as the one person who understands you.
  - Cues: Portray friends or other support as hostile or unable to understand, especially alongside 'only I understand' or a reported break in contact; An attempt to reconnect needs the preceding account of others being discredited. Contact alone gives no label
- `loaded-language` (unit) [needs: the surrounding passage] **Loaded language** - A speaker's special vocabulary builds a judgment into the words you use.
  - Cues: Show a group's term for a thought or act carrying praise or blame. One explicit substitution such as 'they call asking questions backsliding' suffices; A reply reclaiming ordinary wording needs the group's prior evaluative substitution. Mark that substitution
- `thought-terminating-cliche` (unit) **Thought-terminating cliché** - A stock phrase closes a question without answering it.
  - Cues: Meet a specific question or doubt with a stock saying that closes discussion without answering; A renewed request for an answer needs the earlier slogan used to dismiss it. Mark the dismissal
- `confession` (unit) **Confession** - A speaker presses you to reveal something you'd usually keep private.
  - Cues: Press for disclosure of a private act, wish, failing or secret in the listener's own words; A refusal to share names or details needs the preceding demand for private information. Mark the demand
- `dependency-building` (unit) **Sole-source claim** - A speaker claims that only they can give you something you need or want.
  - Cues: Claim only one person, recording or source can meet a particular need or produce a feeling; Seeking another opinion needs the preceding exclusive claim. Seeking help alone gives no label
- `phobia-of-leaving` (unit) **Fear of leaving** - A speaker paints leaving as frightening, costly or impossible.
  - Cues: Predict a specific loss or distress if the listener quits or leaves; A plan for support while leaving needs the prior threat about departure. Mark the threat
- `blame-reversal` (unit) **Blame reversal** - The speaker turns your complaint into an accusation against you and may cast themselves as the injured party.
  - Cues: Turn a complaint back on the person raising it, blaming them for the problem or for hurting the speaker; A reply returning to the original concern needs the preceding transfer of blame. Mark the reversal
- `hot-and-cold` (unit) [needs: the surrounding passage] **Hot and cold** - The speaker switches unpredictably between affection and distance, leaving you wondering when the warmth will return.
  - Cues: Show affection withdrawn abruptly and restored without a clear reason; Checking for which reception to expect needs the preceding swings between warmth and distance. Mark those changes
- `milieu-control` (unit) **Milieu control** - The speaker sets rules about what you can read, hear or trust outside the session.
  - Cues: Restrict access to outside information or discredit competing sources in favor of one approved source; Keeping access to outside accounts needs a prior restriction or attack on those sources. Mark that restriction or attack
- `purity-demand` (unit) **Demand for purity** - The speaker holds up an ideal of perfection and finds a shortfall in every success.
  - Cues: Treat a met standard as insufficient by invoking a still more exacting ideal; Giving up on perfection needs the prior judgment that even success falls short. Mark that judgment
- `self-surveillance` (unit) **Self-policing** - The speaker makes you responsible for spotting and reporting or correcting every lapse in their rules.
  - Cues: Require ongoing monitoring of one's own lapses to count, correct or report them; A refusal to continue counting or reporting needs the earlier demand to monitor breaches. Mark that demand
- `triangulation` (unit) **Triangulation** - The speaker brings up a rival, often someone who isn't there, so you feel jealous and compete for approval.
  - Cues: Hold up a rival, a favorite or an ex as more pleasing to the speaker, so the listener must compete for approval or attention; A refusal to compete needs the preceding comparison with a rival. Mark the comparison, never a passing mention of someone else

## Safety and consent (`safety-consent`)

Explain what the session involves, where its limits are and how to stop.

- `scope-limits` (unit) **Scope limits** - State plainly where, when and with whom the session's suggestions apply, and where they do not.
  - Cues: Limit a set of orders or suggestions to stated people, times or places; Specify settings outside which the session's rules have no force
- `safety-override` (unit) **Emergency wake** - Invite the listener to set the session aside and become alert if something needs their attention.
  - Cues: [both required] Name an interruption or urgent need that takes priority; [both required] Direct the listener to set the exercise aside and return to alertness
- `consent-check` (unit) **Consent check** - Pause, explain what comes next and wait for the listener to choose whether to continue.
  - Cues: Offer an actual choice about continuing or changing activity and wait for the decision; End playback and leave starting a specified next activity to a separate listener action
- `content-warning` (unit) **Content note** - Before the session starts, state plainly what the recording contains, what it suggests, and what, if anything, lasts afterward.
  - Cues: Before participation, name a particular theme, activity or effect. A purpose and location alone give no content warning; Explain in advance which cue or role the session uses and how long it lasts
- `aftercare` (unit) [needs: the surrounding passage] **Aftercare** - Step out of role after an intense scene and offer reassurance and practical care.
  - Cues: Step out of an intense role and offer reassurance, contact or conversation; Offer practical comfort or settling time explicitly after a demanding scene
- `safeword` (unit) **Safeword** - Agree on a word that tells the person leading the session to stop immediately.
  - Cues: [both required] Name a spoken signal the listener gives a live partner; [both required] A rule like 'red ends the scene' or a promise to stop tells what happens on hearing it. A word used privately to reverse an effect gives self-cancellation
- `nonverbal-stop-signal` (unit) **Nonverbal stop signal** - Agree on a signal the listener can give without speaking that tells the other person to stop immediately.
  - Cues: [both required] Specify a wordless signal the listener gives another person; [both required] A live rule like 'tap twice to stop', a promise or a demonstration ties it to the partner stopping. A private gesture that reverses an effect gives self-cancellation
- `self-cancellation-cue` (unit) **Self-cancellation cue** - Offer a word or action the listener can use to invite an effect to fade or to start coming out of trance.
  - Cues: Give the listener a word to use independently to end an effect or role; Assign a self-initiated act that starts waking or reverses an effect without a partner's intervention
- `suggestion-cancellation` (unit) **Suggestion cancellation** - Name the temporary suggestion you're withdrawing and invite the listener to notice how they feel now.
  - Cues: End a current suggestion or restore a function immediately, even mid-session. 'Now it moves freely again' releases a stuck hand; Restore ordinary movement, sensation, speech or recall. Add trigger removal only if the cue also loses its assigned meaning
- `fantasy-reality-boundary` (unit) **Fantasy boundary** - State that the roleplay's claims about the listener are fiction and end when the session ends.
  - Cues: [both required] Identify a role, name or rule as belonging to play; [both required] Say when it ends or what no longer applies outside the game
- `listening-safety` (unit) **Listening conditions** - Tell the listener when and where not to listen, and how to set up a safe place to listen.
  - Cues: Specify circumstances in which to avoid or postpone playback, including a precaution before listening; Have the listener check position, surroundings or player access before a particular exercise

## Session structure (`structure`)

Choose how the parts of a session fit together and how the listener moves from one to the next.

- `loop-structure` (unit) [needs: the surrounding passage] **Loop** - Write a recording, or a block inside one, so that its end runs straight into its beginning and it can repeat without a seam.
  - Cues: The last words lead back into the first. Mark the two halves of the join separately if other material intervenes; Mark a replay direction such as '[play twice]' or '[repeat from the top]' on its own. Include wording at the ends only where it shows the join
- `series-structure` (unit) [needs: the surrounding passage] **Series** - Spread the work over several recordings meant to be heard in order, each building on the ones before.
  - Cues: Refer to a skill or cue from an earlier installment and pick it up again. Quote the reference through the handoff to the current exercise; Connect today's lesson to the next recording. End at the preview and mark later links separately
- `story-frame-structure` (unit) [needs: the surrounding passage] **Story frame** - Set the whole session inside one fictional scene, so induction, suggestions and wake all happen as events in the story.
  - Cues: [both required] The same fictional situation carries entry, the exercise and the return. A shared theme or host alone falls short; [both required] Entry and waking happen as plot events. Quote from the event leading in through the event bringing the listener back. Mark separated story passages individually if ordinary instructions interrupt the plot
- `call-and-response-structure` (unit) [needs: the surrounding passage] **Call and response** - Give the listener a recurring part throughout the session, answering prompts aloud or silently.
  - Cues: [both required] Set a pattern of speaker prompts and listener replies, aloud or silent; [both required] Include at least two turns or answer gaps. Start with the rule or first prompt and stop at the last consecutive reply or gap. Mark later runs separately
- `instructional-structure` (unit) [needs: the surrounding passage] **Practice session** - Frame the session as a lesson that teaches one response, then has the listener practice it in repeated rounds with feedback.
  - Cues: [both required] Teach or demonstrate a skill and give the listener a turn; [both required] Include feedback, a correction or a question about the attempt. Follow any retries through the last check. Stop before homework
- `recap-structure` (unit) [needs: the surrounding passage] **Recap** - Before waking, repeat the main suggestions briefly in their original order.
  - Cues: Gather earlier instructions into a short review near the close. Start at the review announcement or first restated step; Follow one last run through familiar steps to the last restatement. Leave out the original exercises and any waking count
- `choose-your-own-structure` (unit) **Branching** - Let the listener choose what comes next by offering distinct paths through the session.
  - Cues: Quote the choice and the destination for each option through the last branch instruction; Different choices lead to different tracks or passages, even if the paths later rejoin. Leave the passages themselves out
- `break-state` (unit) [needs: the surrounding passage] **Break state** - Between two exercises, give the listener something plain and unrelated to do so the first feeling fades before the next one starts.
  - Cues: [both required] After one exercise or feeling has finished, set a neutral, unrelated task or question, such as naming colors, a sum or what was for lunch; [both required] Go on to a separate exercise, or test a cue, once that small task is done

## Delivery and production (`delivery`)

Choose how the lines are spoken, and what the listener hears or sees around them.


### Auditory beats (`auditory-beats`)

Put a regular pulse under the voice using one tone or a pair of tones.

- `binaural-beats` (unit) [needs: a stage direction or the audio] **Binaural beats** - Send a different steady tone to each ear so their frequency difference may be heard as a beat.
  - Cues: A production direction assigns two steady, slightly different pitches separately to opposite ears; Channel evidence shows one steady tone per ear with a small frequency difference and no pulse on either side alone
- `monaural-beats` (unit) [needs: a stage direction or the audio] **Monaural beats** - Mix two nearby pitches together so the sound itself swells and fades at a steady rate.
  - Cues: Direct two nearby steady pitches to be mixed in the same channel; Send the same blend of close frequencies to both ears so either channel alone pulses
- `isochronic-tones` (unit) [needs: a stage direction or the audio] **Isochronic tones** - Switch a tone on and off at regular intervals to make an even pulse.
  - Cues: A direction gates a single tone on and off at a fixed rate; Specify regular bursts and gaps at one pitch, by interval or pulses per second
- `analog-marking` (unit) [needs: a stage direction or the audio] **Analog marking** - Set chosen words apart by a change of tone, pace, volume or a pause, so they stand out as a second message.
  - Cues: Direction or audible emphasis isolates a few words that form a suggestion before the voice returns to normal; The same emphasis picks out separated words that read together as a suggestion. Mark only the emphasized stretches with their delivery changes
- `matching` (unit) [needs: a stage direction or the audio] **Matching** - Follow the listener's pace, posture or manner of speaking to help them feel at ease with you.
  - Cues: Live direction to adopt the listener's observed posture, expression or speech pattern; Adjust voice timing or pace to follow the listener's actual breathing or speech as it changes
- `fast-speech` (unit) [needs: a stage direction or the audio] **Rapid delivery** - Run short phrases together at speed to give the listener little time to weigh each one.
  - Cues: A direction calls for a passage delivered fast or in a rush; A directed or audible burst of quick phrases with almost no gaps. Short clauses alone give no delivery evidence
- `slow-pacing` (unit) [needs: a stage direction or the audio] **Slowing pace** - Speak more slowly, with longer pauses, as the session moves from induction into depth.
  - Cues: Directions progressively slow the reading across phrases; Successive tempo or pause instructions spread the delivery out more and more. Punctuation alone is insufficient
- `tone-shift` (unit) [needs: a stage direction or the audio] **Tone shift** - Change the voice's register for a passage: lower, firmer, softer or flatter than the lines before it.
  - Cues: Mark the direction that changes an established voice for a passage, such as '[lower voice]'. Stop at the direction. Brief emphasis with an immediate reset belongs to analog marking; A direction changes the voice to a whisper. Mark both tone shift and whisper. A lone '[whisper]' gives whisper alone. Ignore titles and tags
- `whisper` (unit) [needs: a stage direction or the audio] **Whisper** - Deliver lines in a whisper or very close to the microphone so the voice feels near and private.
  - Cues: A direction calls for whispered delivery. Add tone shift for a change into whisper from an established voice; A direction combines very soft speech with close microphone placement. A title, tag or '[lower voice]' alone gives no whisper
- `layered-voices` (unit) [needs: a stage direction or the audio] **Layered voices** - Overlap audible voices so the listener has several lines of speech to follow at once.
  - Cues: Direct two or more audible voices to overlap. Include the lines assigned to each voice for that overlap; A second line runs underneath the lead or follows at a stated offset while the lead continues. Stop where the overlap ends
- `subliminal-track` (unit) [needs: a stage direction or the audio] **Subliminal track** - Mix spoken suggestions below easy audibility, under music or the main voice, so they are not consciously heard.
  - Cues: Mix speech below intelligibility or mask it under another sound by direction; A production note specifies hidden or subliminal speech under another track. A title or tag alone falls short
- `stereo-panning` (unit) [needs: a stage direction or the audio] **Panning** - Place a voice on the left or right of a stereo recording, or move it between the two.
  - Cues: Direct a voice or sound to a stereo position or across the channels; Assign separate voices or lines to left and right ears in production notes
- `metronome` (unit) [needs: a stage direction or the audio] **Metronome** - Run a steady tick, pulse or beat under the voice, and slow it if you want the session to slow with it.
  - Cues: Direct a regular clock or metronome tick under speech; A marked repeating tick sets the timing of successive phrases or pauses
- `background-music` (unit) [needs: a stage direction or the audio] **Background music** - Lay music, a drone or ambient sound under the voice for the whole session or a section.
  - Cues: Mark the direction that starts, sustains or changes a musical bed under speech; Include a direction for continuing ambient sound under narration. A stop alone only locates the end
- `sound-effects` (unit) [needs: a stage direction or the audio] **Sound effects** - Insert short non-speech sounds, such as a snap, bell or chime, as cues at chosen moments.
  - Cues: Mark a brief nonverbal sound for playback at a particular word or event; A stage direction calls for a discrete sound such as a snap, chime or buckle click within the scene
- `echo-reverb` (unit) [needs: a stage direction or the audio] **Echo** - Give a word or phrase one or more distinct repeats in the recording.
  - Cues: Direct a delayed copy of a sound or phrase that can be heard separately; Specify a number or fading series of distinct returns in the mix
- `reverb` (unit) [needs: a stage direction or the audio] **Reverberation** - Let the voice ring briefly after each sound to suggest the space around it.
  - Cues: Apply a room or hall effect that blends reflections into a fading tail; Direct a change between dry speech and a reverberant space without distinct repeats
- `breath-synced-delivery` (unit) [needs: a stage direction or the audio] **Breath-synced pacing** - Time phrases to a breathing rhythm, usually placing suggestions on the out-breath.
  - Cues: Time speech explicitly to inhalation or exhalation in the delivery notes; Mark successive phrases to be spoken one per breath or leave a breath between them
- `visual-accompaniment` (unit) [needs: a stage direction or the audio] **Visuals** - Pair the audio with something to watch, such as a spiral, captions, flashed words or moving images.
  - Cues: Direct a video, pattern or scene to appear on screen alongside speech; Display words, captions or flashes in sync with the script by production direction
- `silence` (unit) [needs: a stage direction or the audio] **Silence** - Leave deliberate stretches of silence in the recording, from a few seconds to minutes.
  - Cues: Specify a timed interval without speech in a stage direction; Direct a sustained break such as '[long pause]' or '[music only]'. A bare beat or pause is insufficient
- `command-tonality` (unit) [needs: a stage direction or the audio] **Command tonality** - Let the voice drop at the end of a question or suggestion so that it lands as a command.
  - Cues: A direction or the recording has the pitch fall at the end of a suggestion, such as '[voice falls]' on its last word; The same line is marked to rise when it is a real question and to fall when it asks for an action
- `mismatching` (unit) [needs: a stage direction or the audio] **Mismatching** - Deliberately depart from the other person's pace, posture or tone to loosen rapport, change the energy or close an exchange.
  - Cues: [both required] Notice the other person's present pace, posture or tone; [both required] Direct the speaker to take up a clearly different one on purpose, such as sitting up while they slump or slowing down while they rush
