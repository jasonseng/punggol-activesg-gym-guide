import type { ExerciseGuide } from '../types/gym';

export const PUNGGOL_EXERCISES: ExerciseGuide[] = [
  // ===================== LEGS (6) =====================
  {
    id: 'technogym-seated-leg-press',
    name: 'Seated Horizontal Leg Press',
    stationName: 'Technogym Seated Leg Press',
    quantity: 1,
    zone: 'Leg Machines · L2',
    category: 'Legs',
    template: 'seated-leg-press',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'calves'],
    setupChecklist: [
      'Adjust seat distance pin so knees sit slightly past 90° at the start without lower-back rounding.',
      'Place feet shoulder-width in the middle of the footplate with toes flared 10–15° outward.',
      'Select working weight pin and verify the red/yellow range-limit stop is secure.',
      'Grip both side handles firmly to keep pelvis pinned flush against the back pad.',
    ],
    directions: {
      setupAndBracing:
        'Sit tall with shoulder blades retracted, head neutral on the headrest, and take a diaphragmatic breath to brace your core before pressing away from the stop.',
      eccentricPhase:
        'Bend knees smoothly toward your chest until thighs reach just shy of parallel, stopping immediately before your tailbone tucks off the seat pad.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Drive forcefully through the mid-foot and heel to push the carriage away, maintaining knee tracking directly over your second and third toes.',
      breathingAndSqueeze:
        'Exhale past the mid-point sticking zone and finish 95% extended—keep a soft micro-bend at the knees and squeeze quads firmly for 0.5 seconds.',
    },
    commonErrors: [
      {
        error: 'Locking out knees aggressively at the top',
        fix: 'Stop just short of full bony extension so muscular tension stays on the quads and protects the knee joint.',
      },
      {
        error: 'Tailbone curling upward at maximum depth',
        fix: 'Move the seat pin one notch further back and cap depth right where your lower back stays pressed to the pad.',
      },
    ],
    busyAlternativeId: 'plate-loaded-leg-press',
    busyAlternativeNote: 'Move across to one of the two 45° Plate-Loaded Leg Presses for similar quad/glute mechanics.',
    defaultPrescription: { sets: 4, reps: '10-12', restSeconds: 90 },
  },
  {
    id: 'plate-loaded-leg-press',
    name: '45° Plate-Loaded Leg Press',
    stationName: 'Plate-Loaded Leg Press',
    quantity: 2,
    zone: 'Leg Machines · L2',
    category: 'Legs',
    template: 'angled-leg-press',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'calves'],
    setupChecklist: [
      'Load balanced Technogym bumper/iron plates evenly on both horns before stepping in.',
      'Set backrest angle low enough for comfortable hip flexion without lumbar tucking.',
      'Position feet shoulder-width (mid-low for quads, higher for glutes/hamstrings) with heels flat.',
      'Confirm both mechanical safety catch handles rotate freely before lowering the sled.',
    ],
    directions: {
      setupAndBracing:
        'Press the sled slightly up to disengage both safety handles outward, brace ribs down against the spine, and pull down aggressively on the side handles.',
      eccentricPhase:
        'Lower the carriage steadily over 3 full seconds, letting knees track outward over toes and keeping full heel contact on the plate.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Push through full tripod foot contact (big toe, pinky toe, heel) to accelerate the sled smoothly upward without bouncing off the bottom.',
      breathingAndSqueeze:
        'Inhale deeply while lowering, hold brace through the reversal, exhale powerfully past the sticking point, and maintain constant tension at the top.',
    },
    commonErrors: [
      {
        error: 'Heels lifting off the footplate at the bottom',
        fix: 'Raise your feet 3–5 cm higher on the platform and cue driving through your heels and mid-foot.',
      },
      {
        error: 'Hands pushing on knees to assist the lift',
        fix: 'Keep both hands locked onto the side handles to stabilize the pelvis and prevent shifting torque to the spine.',
      },
    ],
    busyAlternativeId: 'power-rack',
    busyAlternativeNote: 'Use either of the 2x Power Racks for Barbell Back Squats or Goblet Squats if both sleds are taken.',
    defaultPrescription: { sets: 4, reps: '8-12', restSeconds: 120 },
  },
  {
    id: 'technogym-ghd',
    name: 'Glute-Ham Raise / Posterior Extension',
    stationName: 'Technogym GHD',
    quantity: 1,
    zone: 'Posterior Chain · L2',
    category: 'Legs',
    secondaryCategories: ['Accessories'],
    template: 'ghd-hinge',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'calves', 'core'],
    setupChecklist: [
      'Adjust horizontal footplate distance so your knees sit comfortably at the center-front of the curved thigh pads.',
      'Anchor balls of the feet firmly against the footplate and lock heels tightly under the top ankle rollers.',
      'Set step height safely so mounting and dismounting requires zero twisting.',
    ],
    directions: {
      setupAndBracing:
        'Start tall with hips locked, knees braced into the pad, spine neutral, and arms crossed over the chest for balanced lever loading.',
      eccentricPhase:
        'Extend knees smoothly and lower your torso forward with hips remaining rigid and straight—do not break sharply at the waist.',
      tempo: '3-0-1-0',
      concentricPhase:
        'Drive toes actively into the footplate while pulling with your hamstrings and glutes to curl your body back to vertical.',
      breathingAndSqueeze:
        'Inhale as you descend toward horizontal, brace hard at the bottom, and exhale while squeezing hamstrings and glutes to upright.',
    },
    commonErrors: [
      {
        error: 'Hyperextending the lower back at the top',
        fix: 'Finish with a neutral pelvis and ribs stacked directly over hips rather than leaning backward.',
      },
      {
        error: 'Bending hips instead of driving through the knees',
        fix: 'Shorten the footplate slightly and cue pressing knees firmly into the crescent pad throughout the rep.',
      },
    ],
    busyAlternativeId: 'back-extension',
    busyAlternativeNote: 'Switch to the 45° Back Extension bench with a slight upper-back round for strong glute/hamstring loading.',
    defaultPrescription: { sets: 3, reps: '8-10', restSeconds: 90 },
  },
  {
    id: 'technogym-glute-kickback',
    name: 'Standing Machine Glute Kickback',
    stationName: 'Technogym Glute Kickback',
    quantity: 1,
    zone: 'Leg Machines · L2',
    category: 'Legs',
    template: 'glute-kickback',
    primaryMuscles: ['glutes'],
    secondaryMuscles: ['hamstrings', 'quads', 'core'],
    setupChecklist: [
      'Adjust chest pad height so your torso hinges forward roughly 30–40° with forearms braced comfortably.',
      'Plant your standing foot squarely on the base deck with knee unlocked for hip stability.',
      'Align the working foot arch/heel cleanly under the contoured swing footpad and select light-to-moderate weight.',
    ],
    directions: {
      setupAndBracing:
        'Pull chest lightly into the pad, engage your abdominals to keep the lumbar spine flat, and lock your hips level with the floor.',
      eccentricPhase:
        'Allow the swing arm to return smoothly forward under full control until your working knee nears hip level directly beneath you.',
      tempo: '2-0-1-1',
      concentricPhase:
        'Drive your heel backward and slightly upward in an arc strictly through hip extension, keeping your pelvis completely square.',
      breathingAndSqueeze:
        'Exhale during the kickback and hold a crisp 1-second isometric glute squeeze at full hip extension before inhaling on the return.',
    },
    commonErrors: [
      {
        error: 'Arching the lower back to swing the pad higher',
        fix: 'Stop hip extension before your lower back dips and lighten the pin weight to isolate pure glute contraction.',
      },
      {
        error: 'Rotating the working hip open to the side',
        fix: 'Keep both hip bones pointed straight down at the floor pad and brace the standing leg firmly.',
      },
    ],
    busyAlternativeId: 'technogym-dual-cable',
    busyAlternativeNote: 'Attach an ankle strap on either of the 2x Technogym Dual Cable Machines set to the lowest pulley.',
    defaultPrescription: { sets: 3, reps: '12-15 / leg', restSeconds: 60 },
  },
  {
    id: 'technogym-lying-leg-curl',
    name: 'Prone Lying Leg Curl',
    stationName: 'Technogym Lying Leg Curl',
    quantity: 1,
    zone: 'Leg Machines · L2',
    category: 'Legs',
    template: 'lying-leg-curl',
    primaryMuscles: ['hamstrings'],
    secondaryMuscles: ['calves', 'glutes'],
    setupChecklist: [
      'Position your knee joint directly aligned with the red machine pivot axis so the pad never rolls up your calves.',
      'Adjust ankle roller pad length so it rests just above the Achilles tendon (just behind the heel).',
      'Set the start-angle pin to allow a smooth full stretch without hyperextending the knee.',
    ],
    directions: {
      setupAndBracing:
        'Lie prone with hands wrapped around the lower stabilizer handles, gently tuck your tailbone, and press hips firmly into the angled bench crest.',
      eccentricPhase:
        'Lower the ankle roller slowly over 3 full seconds until knees approach full extension, keeping hamstrings continuously under load.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Flex knees explosively yet smoothly, pulling heels toward your glutes while keeping hips glued down to the pad.',
      breathingAndSqueeze:
        'Exhale on the curl upward, squeeze hamstrings hard for 1 full second at peak flexion, and inhale steadily on the slow lowering phase.',
    },
    commonErrors: [
      {
        error: 'Hips lifting off the bench during the curl',
        fix: 'Drive your pubic bone actively into the bench pad and reduce weight so knees do not turn it into a hip hinge.',
      },
      {
        error: 'Feet flaring outward and calves taking over',
        fix: 'Keep ankles in neutral dorsiflexion (toes pulled gently toward shins) and thighs parallel.',
      },
    ],
    busyAlternativeId: 'stability-ball',
    busyAlternativeNote: 'Grab the Stability Ball for Supine Hamstring Curls or perform Dumbbell RDLs on the free-weight floor.',
    defaultPrescription: { sets: 3, reps: '10-12', restSeconds: 75 },
  },
  {
    id: 'technogym-abductor-adductor',
    name: 'Dual Hip Abductor / Adductor',
    stationName: 'Technogym Abductor / Adductor',
    quantity: 1,
    zone: 'Leg Machines · L2',
    category: 'Legs',
    template: 'hip-ab-adductor',
    primaryMuscles: ['abductors', 'adductors'],
    secondaryMuscles: ['glutes', 'core'],
    setupChecklist: [
      'Rotate knee pads outward for Abduction (outer hips/glutes) or inward for Adduction (inner thighs).',
      'Pull the yellow range-of-motion lever to set a comfortable, pain-free stretch start width.',
      'Recline spine gently against the back pad and grip side handles with ankles planted on foot pegs.',
    ],
    directions: {
      setupAndBracing:
        'Anchor your lower back softly against the backrest, brace your midsection, and initiate tension gently against the knee pads before starting.',
      eccentricPhase:
        'Resist the weight stack smoothly on the return phase over 2–3 seconds, avoiding letting the plates slam together at the start.',
      tempo: '2-1-1-1',
      concentricPhase:
        'Drive knees outward evenly (Abduction) or squeeze knees smoothly together (Adduction) without momentum or hip rocking.',
      breathingAndSqueeze:
        'Exhale through peak contraction, pause 1 second at maximum width/closure, and inhale slowly while returning to the stretch position.',
    },
    commonErrors: [
      {
        error: 'Slamming weight plates between repetitions',
        fix: 'Pause 1 cm before the stack touches down to keep constant mechanical tension across the hip stabilizers.',
      },
      {
        error: 'Hunching forward excessively on abduction',
        fix: 'Keep a neutral spine resting against the backrest to target glute medius/minimus uniformly without lower-back strain.',
      },
    ],
    busyAlternativeId: 'technogym-glute-kickback',
    busyAlternativeNote: 'Use the Glute Kickback or a Dual Cable ankle-strap lateral hip raise / adduction sweep.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },

  // ===================== CHEST (1 primary + cross-station pairings) =====================
  {
    id: 'technogym-pec-deck-fly',
    name: 'Seated Pec Deck Chest Fly',
    stationName: 'Technogym Pec Deck Fly',
    quantity: 1,
    zone: 'Chest & Push · L2',
    category: 'Chest',
    template: 'pec-deck',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'upper_chest'],
    setupChecklist: [
      'Adjust seat height so vertical handles sit directly level with your mid-sternum (mid-chest line).',
      'Set the top lever-arm start pins so shoulders experience a comfortable chest stretch without anterior shoulder pinch.',
      'Plant feet flat and glue your upper back and head comfortably onto the vertical pad.',
    ],
    directions: {
      setupAndBracing:
        'Depress shoulder blades down and back against the pad, maintain a soft 15–20° bend in your elbows, and lift your sternum slightly.',
      eccentricPhase:
        'Open arms out wide in a sweeping horizontal arc until elbows reach just in line with your torso—feel a deep pectoral stretch.',
      tempo: '3-1-1-1',
      concentricPhase:
        'Sweep inner elbows toward one another as if hugging a wide tree barrel rather than pushing hands straight forward.',
      breathingAndSqueeze:
        'Exhale as handles come together, hold a firm 1-second mid-chest contraction with shoulders staying pinned back, then inhale on the opening arc.',
    },
    commonErrors: [
      {
        error: 'Shoulders rolling forward at the peak squeeze',
        fix: 'Keep shoulder blades retracted into the pad throughout the entire rep so pectorals do the work instead of front delts.',
      },
      {
        error: 'Seat set too low causing elbow flare into shoulder impingement',
        fix: 'Raise the seat until your wrists, elbows, and mid-chest line up horizontally.',
      },
    ],
    busyAlternativeId: 'technogym-dual-cable',
    busyAlternativeNote: 'Move to one of the 2x Technogym Dual Cable Machines set to chest height for Standing Cable Chest Flyes.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 75 },
  },

  // ===================== BACK (5) =====================
  {
    id: 'technogym-tbar-row',
    name: 'Chest-Supported T-Bar Row',
    stationName: 'Technogym T-Bar Row',
    quantity: 1,
    zone: 'Back Machines · L2',
    category: 'Back',
    template: 'tbar-row',
    primaryMuscles: ['mid_back', 'lats'],
    secondaryMuscles: ['rear_delts', 'traps', 'biceps'],
    setupChecklist: [
      'Adjust chest pad height so your upper chest overhangs just cleanly at the top edge, allowing free breathing.',
      'Plant both feet securely onto the textured angled footplates with knees slightly flexed.',
      'Choose wide pronated handles for upper-back/rhomboids or narrow neutral handles for lat thickness.',
    ],
    directions: {
      setupAndBracing:
        'Load evenly on the weight horn, anchor sternum cleanly into the chest pad, and let your shoulder blades protract slightly at the bottom.',
      eccentricPhase:
        'Lower the lever arms smoothly over 3 seconds until elbows nearly extend and your mid-back stretches around your ribcage.',
      tempo: '3-1-1-1',
      concentricPhase:
        'Initiate by pulling shoulder blades back and down, then drive elbows past your torso line while keeping your chest flat on the pad.',
      breathingAndSqueeze:
        'Exhale on the drive up, hold a strong 1-second upper-back squeeze at top contraction, then inhale calmly as arms lower.',
    },
    commonErrors: [
      {
        error: 'Lifting chest aggressively off the pad to jerk weight up',
        fix: 'Reduce plate weight slightly and glue your sternum to the pad so momentum cannot steal tension from the back.',
      },
      {
        error: 'Shrugging shoulders toward the ears while pulling',
        fix: 'Cue driving elbows down toward your hips to engage lats and mid-traps instead of overloading the upper neck.',
      },
    ],
    busyAlternativeId: 'technogym-low-row',
    busyAlternativeNote: 'Switch to the Technogym Low Row machine or perform chest-supported dumbbell rows on one of the 4x Adjustable Benches.',
    defaultPrescription: { sets: 4, reps: '8-12', restSeconds: 90 },
  },
  {
    id: 'technogym-assisted-pullup',
    name: 'Counterbalanced Assisted Pull-Up',
    stationName: 'Technogym Assisted Pull-Up',
    quantity: 1,
    zone: 'Back Machines · L2',
    category: 'Back',
    secondaryCategories: ['Chest'],
    template: 'assisted-pullup',
    primaryMuscles: ['lats', 'mid_back'],
    secondaryMuscles: ['biceps', 'rear_delts', 'core'],
    setupChecklist: [
      'Remember on assisted machines: higher pin weight gives MORE assistance (easier); lower pin weight makes it harder.',
      'Step carefully onto the side foot steps first, select neutral or wide pull-up handles, then place one knee at a time onto the platform.',
      'Note: flip up the knee pad to perform unassisted bodyweight pull-ups or chest-forward triceps dips.',
    ],
    directions: {
      setupAndBracing:
        'Hang smoothly with arms fully extended, lightly depress shoulder blades downward, and engage your core so your torso stays vertically stacked.',
      eccentricPhase:
        'Lower slowly from chin-over-bar to a full controlled dead-hang stretch over 3 seconds without letting the stack clank.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Drive elbows down into your back pockets and lift your collarbone smoothly toward the bar with a tall, proud chest.',
      breathingAndSqueeze:
        'Exhale as you pull upward, hold briefly at peak height with elbows tucked slightly forward, and inhale steadily on the slow descent.',
    },
    commonErrors: [
      {
        error: 'Cutting the bottom range short to avoid dead hang',
        fix: 'Allow arms to fully extend at the bottom while keeping slight scapular control for maximal lat stretch.',
      },
      {
        error: 'Crashing knees down onto the counterweight pad',
        fix: 'Descend with controlled tempo and carefully step off one foot onto the side stair before releasing the handles.',
      },
    ],
    busyAlternativeId: 'technogym-lat-pulldown',
    busyAlternativeNote: 'Move directly to the Technogym Lat Pulldown or Plate-Loaded Lat Pulldown for identical vertical pulling.',
    defaultPrescription: { sets: 3, reps: '8-12', restSeconds: 90 },
  },
  {
    id: 'technogym-low-row',
    name: 'Seated Horizontal Low Row',
    stationName: 'Technogym Low Row',
    quantity: 1,
    zone: 'Back Machines · L2',
    category: 'Back',
    template: 'low-row',
    primaryMuscles: ['mid_back', 'lats'],
    secondaryMuscles: ['biceps', 'rear_delts', 'forearms'],
    setupChecklist: [
      'Set seat height so the handles track directly toward your lower sternum / upper abdomen when seated upright.',
      'Adjust chest pad depth so you reach a full forward stretch comfortably without straining your lower back.',
      'Plant feet firmly on the lower plates and select neutral parallel grips (lat focus) or wide grips (upper back).',
    ],
    directions: {
      setupAndBracing:
        'Anchor sternum firmly against the pad, keep neck neutral looking forward, and initiate the pull by depressing shoulders.',
      eccentricPhase:
        'Extend elbows slowly forward over 3 seconds until arms are straight and shoulder blades glide smoothly around the ribcage.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Pull handles back in a tight horizontal arc, keeping elbows tucked near your torso and wrists straight.',
      breathingAndSqueeze:
        'Exhale through the pull, hold a crisp 1-second contraction pinching your shoulder blades together, then inhale on the return.',
    },
    commonErrors: [
      {
        error: 'Rounding shoulders forward during peak contraction',
        fix: 'Stop pulling once elbows pass the torso line and focus on opening the collarbone at the finish.',
      },
      {
        error: 'Pulling mostly with biceps and bending wrists inward',
        fix: 'Think of hands purely as hooks and cue driving your elbows straight backward past your ribs.',
      },
    ],
    busyAlternativeId: 'technogym-multi-station-cable',
    busyAlternativeNote: 'Use the low-row seat on the Technogym Multi-Station Cable or grab Dumbbells at a flat/adjustable bench.',
    defaultPrescription: { sets: 4, reps: '10-12', restSeconds: 90 },
  },
  {
    id: 'technogym-lat-pulldown',
    name: 'Selectorized Vertical Lat Pulldown',
    stationName: 'Technogym Lat Pulldown',
    quantity: 1,
    zone: 'Back Machines · L2',
    category: 'Back',
    template: 'lat-pulldown',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['mid_back', 'biceps', 'rear_delts', 'forearms'],
    setupChecklist: [
      'Adjust the foam thigh restraint pad tightly over your lower quads so your body cannot lift off the seat.',
      'Take a thumbless or standard grip roughly 1.3–1.5× shoulder width on the angled wide lat bar.',
      'Sit centered beneath the overhead pulley and align torso upright with a subtle 10–15° lean back.',
    ],
    directions: {
      setupAndBracing:
        'Secure knees beneath the roller pads, lift your chest slightly toward the ceiling, and pack shoulders down out of your ears before bending your elbows.',
      eccentricPhase:
        'Allow the bar to glide smoothly upward over 3 seconds to full overhead arm extension, keeping lats loaded into a deep stretch.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Pull the bar cleanly in front of your face to your upper collarbone by driving elbows straight down toward your hips.',
      breathingAndSqueeze:
        'Exhale during the pulldown, pause 0.5 seconds feeling lat tension below your armpits, and inhale steadily on the slow ascent.',
    },
    commonErrors: [
      {
        error: 'Swinging torso backward past 35° to turn it into a row',
        fix: 'Maintain a quiet, fixed 10–15° torso lean and drop weight slightly so lats drive the entire vertical pull.',
      },
      {
        error: 'Pulling the bar behind the neck',
        fix: 'Always pull in front to your upper chest to protect the shoulder capsule and cervical spine.',
      },
    ],
    busyAlternativeId: 'plate-loaded-lat-pulldown',
    busyAlternativeNote: 'Step straight over to the converging Plate-Loaded Lat Pulldown or use the Assisted Pull-Up station.',
    defaultPrescription: { sets: 4, reps: '10-12', restSeconds: 90 },
  },
  {
    id: 'plate-loaded-lat-pulldown',
    name: 'Converging Plate-Loaded Lat Pulldown',
    stationName: 'Plate-Loaded Lat Pulldown',
    quantity: 1,
    zone: 'Back Machines · L2',
    category: 'Back',
    template: 'lat-pulldown',
    primaryMuscles: ['lats'],
    secondaryMuscles: ['mid_back', 'biceps', 'rear_delts'],
    setupChecklist: [
      'Load equal weight plates on both iso-lateral horns (you can also train one arm at a time for imbalances).',
      'Adjust seat height so arms reach a full vertical overhead stretch while thighs lock cleanly under the roller pad.',
      'Maintain balanced neutral wrists wrapping firmly around the contoured ergonomic handles.',
    ],
    directions: {
      setupAndBracing:
        'Lock legs beneath the pads, depress shoulder blades down, and lift sternum gently so the converging handles track toward your outer collarbones.',
      eccentricPhase:
        'Extend both arms slowly overhead over 3 seconds, letting your lats stretch wide without losing torso alignment.',
      tempo: '3-1-1-1',
      concentricPhase:
        'Drive elbows downward and slightly inward following the machine’s converging arc until hands settle beside your upper chest.',
      breathingAndSqueeze:
        'Exhale on the downward drive, squeeze your lats hard for 1 second at bottom contraction, and inhale calmly upward.',
    },
    commonErrors: [
      {
        error: 'Letting one arm pull faster than the other on bilateral reps',
        fix: 'Match bar height visually and consider occasional unilateral sets to equalize side-to-side strength.',
      },
      {
        error: 'Shrugging upper traps up as elbows finish down',
        fix: 'Keep shoulders depressed down away from the ears throughout peak contraction.',
      },
    ],
    busyAlternativeId: 'technogym-lat-pulldown',
    busyAlternativeNote: 'Use the selectorized Technogym Lat Pulldown or Technogym Assisted Pull-Up station nearby.',
    defaultPrescription: { sets: 3, reps: '8-12', restSeconds: 90 },
  },

  // ===================== SHOULDERS (2 primary) =====================
  {
    id: 'technogym-lateral-raise',
    name: 'Seated Lateral Raise Machine',
    stationName: 'Technogym Lateral Raise Machine',
    quantity: 1,
    zone: 'Shoulder Zone · L2',
    category: 'Shoulders',
    template: 'lateral-raise',
    primaryMuscles: ['side_delts'],
    secondaryMuscles: ['traps', 'front_delts'],
    setupChecklist: [
      'Adjust seat height carefully so your shoulder joints align squarely with the machine rotation cams.',
      'Rest elbows flat inside the padded arm levers with relaxed wrists (hands softly resting on grips).',
      'Select a modest pin weight—side delts respond best to strict, controlled tempo.',
    ],
    directions: {
      setupAndBracing:
        'Sit tall with your back pressed firmly against the pad, chin tucked slightly, and shoulders depressed downward away from your ears.',
      eccentricPhase:
        'Lower your elbows smoothly over 3 seconds to just above your ribcage without letting the weight plates crash down.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Push outward and upward through the elbow pads—not your hands—until upper arms reach roughly 85–90° (parallel to the floor).',
      breathingAndSqueeze:
        'Exhale on the lift, pause for a crisp 1-second contraction at shoulder height, and inhale steadily as you lower.',
    },
    commonErrors: [
      {
        error: 'Upper traps shrugging up to heave the pads',
        fix: 'Drop the pin weight 1–2 plates and cue pushing your elbows out toward the far walls rather than straight up.',
      },
      {
        error: 'Raising arms well above shoulder level',
        fix: 'Cap height parallel to the floor to keep tension targeted on the lateral deltoid head.',
      },
    ],
    busyAlternativeId: 'technogym-dual-cable',
    busyAlternativeNote: 'Set either of the 2x Technogym Dual Cable Machines to the lowest pulley for single-arm Cable Lateral Raises, or grab light Dumbbells.',
    defaultPrescription: { sets: 4, reps: '12-15', restSeconds: 60 },
  },
  {
    id: 'technogym-shoulder-press',
    name: 'Seated Overhead Shoulder Press',
    stationName: 'Technogym Shoulder Press',
    quantity: 1,
    zone: 'Shoulder Zone · L2',
    category: 'Shoulders',
    template: 'shoulder-press',
    primaryMuscles: ['front_delts', 'side_delts'],
    secondaryMuscles: ['triceps', 'upper_chest', 'traps'],
    setupChecklist: [
      'Adjust seat height so starting handles rest directly beside ear / chin height with forearms vertical.',
      'Choose wide pronated grips for overall deltoid width or narrow neutral grips for gentler shoulder comfort.',
      'Plant feet firmly flat and keep glutes and upper back flush against the backrest.',
    ],
    directions: {
      setupAndBracing:
        'Brace your core to prevent lower-back arching, stack elbows directly beneath wrists (slightly in front of torso in the scapular plane).',
      eccentricPhase:
        'Lower the handles smoothly over 3 seconds back to chin/ear height while maintaining stacked wrists directly above elbows.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Drive the handles vertically upward and slightly inward until arms reach near-full overhead extension without locking joints hard.',
      breathingAndSqueeze:
        'Exhale past eye level, pause briefly at the top with shoulders controlled down from ears, and inhale cleanly while lowering.',
    },
    commonErrors: [
      {
        error: 'Flaring elbows straight out behind the body',
        fix: 'Angle elbows 20–30° forward into the scapular plane for safer shoulder mechanics and stronger pressing leverage.',
      },
      {
        error: 'Excessive lower-back arch lifting off the pad',
        fix: 'Keep ribs tucked down, brace abdominals firmly, and reduce pin weight if your hips slide forward.',
      },
    ],
    busyAlternativeId: 'technogym-adjustable-bench',
    busyAlternativeNote: 'Set one of the 4x Technogym Adjustable Benches to 75° and press Dumbbells overhead for an identical movement path.',
    defaultPrescription: { sets: 4, reps: '8-12', restSeconds: 90 },
  },

  // ===================== CABLES (2) =====================
  {
    id: 'technogym-dual-cable',
    name: 'Dual Adjustable Pulley Cable',
    stationName: 'Technogym Dual Cable Machine',
    quantity: 2,
    zone: 'Cable Bay · L2',
    category: 'Cables',
    secondaryCategories: ['Chest', 'Shoulders'],
    template: 'cable-station',
    primaryMuscles: ['chest', 'rear_delts'],
    secondaryMuscles: ['front_delts', 'side_delts', 'biceps', 'triceps', 'core'],
    setupChecklist: [
      'Set both carriages symmetrically: high for chest flyes/face pulls, mid for cable presses, or low for lateral raises/curls.',
      'Clip matching attachments (D-handles, rope, or ankle cuff) and test cable slack before stepping out.',
      'Take a staggered athletic stance centered evenly between both stacks for balanced tension.',
    ],
    directions: {
      setupAndBracing:
        'Brace your core firmly against the pull angle, stack ribs over pelvis, and anchor shoulders down and back before beginning the set.',
      eccentricPhase:
        'Control the pulleys back smoothly over 3 seconds to full target-muscle stretch without letting the stacks touch.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Sweep or press smoothly along the exact line of cable resistance—for Chest Fly bring hands together at mid-sternum; for Face Pull pull rope to forehead.',
      breathingAndSqueeze:
        'Exhale on peak effort, hold a deliberate 1-second contraction while maintaining balance, and inhale steadily on the return.',
    },
    commonErrors: [
      {
        error: 'Standing too close to the frame so tension drops off',
        fix: 'Step 1–2 feet forward/outward until cables pull taut even at the start of the movement.',
      },
      {
        error: 'Letting the torso swing backward on heavy pulls/presses',
        fix: 'Use a split stance (one foot forward, one back) and lighten the stack slightly to isolate the working muscles.',
      },
    ],
    busyAlternativeId: 'technogym-multi-station-cable',
    busyAlternativeNote: 'Move to the Technogym Multi-Station Cable or grab Dumbbells at an Adjustable Bench.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },
  {
    id: 'technogym-multi-station-cable',
    name: 'Multi-Station Cable (Pushdown / Row / Pulldown)',
    stationName: 'Technogym Multi-Station Cable',
    quantity: 1,
    zone: 'Cable Bay · L2',
    category: 'Cables',
    secondaryCategories: ['Back', 'Shoulders'],
    template: 'cable-station',
    primaryMuscles: ['triceps', 'lats'],
    secondaryMuscles: ['mid_back', 'biceps', 'forearms', 'core'],
    setupChecklist: [
      'Choose the desired bay (high pulley rope pushdown, straight-arm lat pulldown, or low seated cable row).',
      'Secure carabiner clip firmly on the rope or close-grip V-handle and verify the pin rests fully inside the weight plate.',
      'Pin elbows snug against your ribs for pushdowns or hinge slightly forward with straight arms for lat pullovers.',
    ],
    directions: {
      setupAndBracing:
        'Stand tall with knees softly unlocked and lean torso 10° forward over the cable line; pack shoulders down to avoid shrugging.',
      eccentricPhase:
        'Return the handle smoothly over 2–3 seconds until forearms compress past 90° (pushdowns) or arms stretch overhead (straight-arm pulldown).',
      tempo: '2-0-1-1',
      concentricPhase:
        'Extend elbows straight down and spread the rope gently apart beside your hips without drifting elbows forward.',
      breathingAndSqueeze:
        'Exhale cleanly through lockout, hold a tight 1-second contraction, and inhale smoothly as the handle rises.',
    },
    commonErrors: [
      {
        error: 'Elbows flaring outward and drifting up/down on pushdowns',
        fix: 'Glue upper arms vertically along your ribcage so only the elbow joint pivots.',
      },
      {
        error: 'Hunching shoulders down onto the weight stack',
        fix: 'Keep collarbone lifted and brace your abs hard rather than leaning body weight onto the rope.',
      },
    ],
    busyAlternativeId: 'technogym-dual-cable',
    busyAlternativeNote: 'Use either of the 2x Technogym Dual Cable Machines set to high pulley with a rope or straight-bar attachment.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },

  // ===================== FREE WEIGHTS (9) =====================
  {
    id: 'power-rack',
    name: 'Power Rack Barbell Back Squat',
    stationName: 'Power Rack',
    quantity: 2,
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Legs'],
    template: 'power-rack-squat',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'adductors', 'lower_back', 'core'],
    setupChecklist: [
      'Set J-hooks to mid-sternum / collarbone height so you unrack comfortably without tiptoeing.',
      'Set left and right safety spotter arms/pins 3–5 cm below your lowest squat depth.',
      'Verify Olympic bar collars are locked securely on both sleeves before stepping under the bar.',
    ],
    directions: {
      setupAndBracing:
        'Center bar evenly across upper traps (high-bar) or rear delts (low-bar), take 2–3 crisp steps back, inhale 360° into your belly, and lock your ribcage down.',
      eccentricPhase:
        'Unlock hips and knees simultaneously, sitting down smoothly between your knees until thighs reach parallel or slightly below with heels flat.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Drive the mid-foot straight through the floor while keeping chest angle matching hip rise speed—avoid hips shooting up first.',
      breathingAndSqueeze:
        'Hold brace through the bottom turnaround, exhale forcefully past mid-thigh, and re-brace at the top with glutes gently engaged.',
    },
    commonErrors: [
      {
        error: 'Safety spotter pins left off or set way too low',
        fix: 'Always adjust safety bars to just beneath parallel depth before heavy sets.',
      },
      {
        error: 'Knees caving inward (valgus) coming out of the hole',
        fix: 'Cue screwing feet slightly outward into the floor and driving knees over the second/third toes.',
      },
    ],
    busyAlternativeId: 'plate-loaded-leg-press',
    busyAlternativeNote: 'Use either of the 2x Plate-Loaded Leg Presses or Kettlebell Goblet Squats if both Power Racks are occupied.',
    defaultPrescription: { sets: 4, reps: '6-8', restSeconds: 150 },
  },
  {
    id: 'preacher-bench',
    name: 'Preacher Bench Biceps Curl',
    stationName: 'Preacher Bench',
    quantity: 1,
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    template: 'preacher-curl',
    primaryMuscles: ['biceps'],
    secondaryMuscles: ['forearms'],
    setupChecklist: [
      'Adjust seat height so your armpits tuck snugly over the upper edge of the angled pad—no air gap beneath your upper arms.',
      'Grip an EZ-curl fixed barbell or dumbbells with neutral wrists kept firm and flat.',
      'Keep both feet planted steadily flat for stable torso balance.',
    ],
    directions: {
      setupAndBracing:
        'Rest the full length of your triceps flat onto the pad, depress shoulders away from ears, and take a steady breath before starting.',
      eccentricPhase:
        'Lower the bar slowly over 3 full seconds until arms approach 90% extension—keep subtle tension in your biceps instead of snapping elbows straight.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Curl smoothly upward toward shoulder height while keeping upper arms glued firmly against the inclined pad.',
      breathingAndSqueeze:
        'Exhale as the bar clears mid-range, squeeze biceps cleanly just before vertical (where tension remains high), and inhale while lowering.',
    },
    commonErrors: [
      {
        error: 'Bouncing violently out of full elbow lockout',
        fix: 'Control the bottom inch slowly and stop 10° shy of hyperextension to protect the distal biceps tendon.',
      },
      {
        error: 'Lifting elbows off the pad or leaning torso back',
        fix: 'Lighten the load slightly and press upper arms down into the vinyl pad throughout the entire curl.',
      },
    ],
    busyAlternativeId: 'fixed-barbells',
    busyAlternativeNote: 'Stand with a Fixed EZ Barbell or use a Dual Cable Machine low pulley for strict arm curls.',
    defaultPrescription: { sets: 3, reps: '10-12', restSeconds: 60 },
  },
  {
    id: 'fixed-barbells',
    name: 'Fixed Barbell Walking Lunge / EZ Curl',
    stationName: 'Fixed Barbells',
    quantity: 1,
    unitLabel: '1x Rack',
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Legs'],
    template: 'free-weight-lift',
    primaryMuscles: ['quads', 'glutes', 'biceps'],
    secondaryMuscles: ['hamstrings', 'forearms', 'core'],
    setupChecklist: [
      'Pick a balanced fixed bar straight off the rack (use straight bars for lunges/presses, EZ bars for wrist-friendly curls).',
      'Check clear floor lane beside the sled track before performing walking lunges.',
      'Re-rack weights cleanly in ascending kg order after your set.',
    ],
    directions: {
      setupAndBracing:
        'Rack bar cleanly across upper traps (or hold at thighs with straight wrists for curls), brace core tall, and fix eyes straight ahead.',
      eccentricPhase:
        'Step forward smoothly and lower the back knee vertically to 2 cm above the floor over 2–3 seconds while keeping front shin near vertical.',
      tempo: '2-0-1-0',
      concentricPhase:
        'Drive firmly through the full front foot to return tall—for EZ curls, pin elbows along ribs and curl smoothly without shoulder sway.',
      breathingAndSqueeze:
        'Exhale smoothly through the upward drive or curl squeeze and maintain crisp upright posture.',
    },
    commonErrors: [
      {
        error: 'Back knee slamming hard onto the gym floor',
        fix: 'Use a controlled 2-second lowering tempo and stop hovering 2 cm above the turf.',
      },
      {
        error: 'Swinging hips backward during fixed-bar curls',
        fix: 'Stand tall with soft knees, brace glutes lightly, and lower the bar weight so elbows stay pinned.',
      },
    ],
    busyAlternativeId: 'dumbbells',
    busyAlternativeNote: 'Substitute matching-weight Dumbbells for walking lunges, curls, or Romanian deadlifts.',
    defaultPrescription: { sets: 3, reps: '10 / leg', restSeconds: 75 },
  },
  {
    id: 'technogym-weight-plates',
    name: 'Plate Pinch Farmer’s Carry & Overhead Press',
    stationName: 'Technogym Weight Plates',
    quantity: 1,
    unitLabel: '1x Set',
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Accessories'],
    template: 'free-weight-lift',
    primaryMuscles: ['forearms', 'traps', 'core'],
    secondaryMuscles: ['front_delts', 'glutes', 'calves'],
    setupChecklist: [
      'Select matching rubber-coated Technogym plates with integrated ergonomic handgrips (5–20 kg).',
      'Inspect clear floor path along the turf Sled Track or open lifting mat.',
      'Hold plates tightly against outer thighs with thumbs wrapped over the top lip.',
    ],
    directions: {
      setupAndBracing:
        'Deadlift plates cleanly with a flat spine, pack shoulders tall and down away from ears, and brace abdominals firmly like preparing for a gentle tap.',
      eccentricPhase:
        'Walk crisp, measured heel-to-toe steps down the track while keeping the plates calm—zero lateral hip sway.',
      tempo: '25m carry',
      concentricPhase:
        'Pivot steadily with controlled footwork at the turnaround marker and return tall without shrugging.',
      breathingAndSqueeze:
        'Use short, rhythmic braced breaths behind tight abs while maintaining a crushing ergonomic grip throughout.',
    },
    commonErrors: [
      {
        error: 'Walking too fast and letting the torso rock sideways',
        fix: 'Slow your cadence down and focus on keeping shoulders perfectly level like balancing a tray of water.',
      },
      {
        error: 'Rounding shoulders forward under heavy grip load',
        fix: 'Retract shoulder blades gently and look at a fixed spot straight ahead along the horizon.',
      },
    ],
    busyAlternativeId: 'dumbbells',
    busyAlternativeNote: 'Carry a heavy pair of Dumbbells or Kettlebells along the turf track for identical grip and core loading.',
    defaultPrescription: { sets: 3, reps: '25–30 m', restSeconds: 60 },
  },
  {
    id: 'dumbbells',
    name: 'Dumbbell Romanian Deadlift & Press Essentials',
    stationName: 'Dumbbells',
    quantity: 1,
    unitLabel: '1x Rack',
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Legs', 'Chest', 'Shoulders'],
    template: 'free-weight-lift',
    primaryMuscles: ['hamstrings', 'glutes'],
    secondaryMuscles: ['lower_back', 'forearms', 'traps', 'core'],
    setupChecklist: [
      'Grab matching dumbbells off the rack and stand clear of other lifters at arm’s length.',
      'Hold bells lightly in front of your thighs with knuckles facing forward and knees softly bent (15° angle).',
      'Always re-rack dumbbells into their numbered cradles once finished.',
    ],
    directions: {
      setupAndBracing:
        'Tall spine, shoulders pinned gently down into back pockets, chin neutral looking slightly ahead of your toes, deep core brace.',
      eccentricPhase:
        'Push hips straight backward toward the wall behind you over 3 full seconds, grazing dumbbells right along your thighs and shins.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Stop descending once hips stop moving back (mid-shin height), then drive hips forcefully forward by squeezing glutes and hamstrings.',
      breathingAndSqueeze:
        'Inhale slowly down, pause 1 second in the deep hamstring stretch, exhale past your knees, and stand crisp and vertical without leaning back.',
    },
    commonErrors: [
      {
        error: 'Letting dumbbells drift forward away from the legs',
        fix: 'Engage your lats gently to keep the dumbbells brushing lightly along your quads and shins.',
      },
      {
        error: 'Rounding the lower back trying to touch the floor',
        fix: 'Focus on maximal horizontal hip pushback—stop at mid-shin as soon as hamstrings reach full stretch.',
      },
    ],
    busyAlternativeId: 'olympic-bar',
    busyAlternativeNote: 'Substitute an Olympic Bar or pair of Kettlebells for Romanian Deadlifts with identical hinge mechanics.',
    defaultPrescription: { sets: 4, reps: '10-12', restSeconds: 90 },
  },
  {
    id: 'kettlebells',
    name: 'Russian Kettlebell Hinge Swing',
    stationName: 'Kettlebells',
    quantity: 1,
    unitLabel: '1x Set',
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Legs', 'Cardio'],
    template: 'free-weight-lift',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['core', 'lower_back', 'forearms', 'cardio_system'],
    setupChecklist: [
      'Place the kettlebell 30 cm directly ahead of your mid-feet with toes slightly turned out.',
      'Confirm clear space both in front of and behind your hinge stance before starting.',
      'Check handle dryness (wipe sweat off palms first) to ensure secure grip at top speed.',
    ],
    directions: {
      setupAndBracing:
        'Hinge hips back to grip the handle, pack lats down hard ("bend the handle"), hike the bell aggressively back between upper thighs.',
      eccentricPhase:
        'Allow the bell to drop straight back into your hip pocket—do not hinge early until your forearms nearly kiss your inner thighs.',
      tempo: 'Explosive Hinge',
      concentricPhase:
        'Snap hips violently to upright tall plank posture, floating the kettlebell weightlessly to chest height using pure hip power.',
      breathingAndSqueeze:
        'Take a sharp exhale ("tss!") at every top lockout with quads, glutes, and abs braced rock-solid.',
    },
    commonErrors: [
      {
        error: 'Squatting the bell up and down instead of hinging',
        fix: 'Keep shins mostly vertical and push hips horizontally backward while keeping the spine straight.',
      },
      {
        error: 'Using shoulders to lift the bell above eye level',
        fix: 'Treat arms strictly as flexible ropes and let hip snap float the bell naturally to chest height.',
      },
    ],
    busyAlternativeId: 'dumbbells',
    busyAlternativeNote: 'Hold one heavy Dumbbell vertically by its top rubber hex head to perform safe hinge swings.',
    defaultPrescription: { sets: 4, reps: '15-20', restSeconds: 60 },
  },
  {
    id: 'medicine-balls',
    name: 'Medicine Ball Rotational Core Scoop',
    stationName: 'Medicine Balls',
    quantity: 1,
    unitLabel: '1x Set',
    zone: 'Functional Area · L2',
    category: 'Free Weights',
    secondaryCategories: ['Accessories'],
    template: 'free-weight-lift',
    primaryMuscles: ['core'],
    secondaryMuscles: ['front_delts', 'glutes', 'quads'],
    setupChecklist: [
      'Select a bouncy/textured medicine ball (3–8 kg) you can control quickly with straight posture.',
      'Stand perpendicular to open space (avoid tossing straight at mirrors or glass).',
      'Adopt an athletic quarter-squat stance with weight centered over mid-foot.',
    ],
    directions: {
      setupAndBracing:
        'Hold the ball at hip height on your trail side, brace abdominals tightly, and rotate shoulders while keeping knees aligned forward.',
      eccentricPhase:
        'Control the coil cleanly backward across your trail hip over 2 seconds, loading rotational torque through your hips and core.',
      tempo: '2-0-X-0',
      concentricPhase:
        'Pivot your back foot and fire hips and torso explosively across your body to drive the ball straight ahead (or decelerate smoothly for controlled chops).',
      breathingAndSqueeze:
        'Exhale crisply through peak rotational velocity and reset hips square before initiating the next coil.',
    },
    commonErrors: [
      {
        error: 'Twisting purely through the lower back with locked feet',
        fix: 'Pivot the trail heel inward so rotational torque generates safely from the hips and thoracic spine.',
      },
      {
        error: 'Selecting a ball too heavy that slows speed down',
        fix: 'Use a lighter weight focused on fast, crisp hip acceleration and deceleration.',
      },
    ],
    busyAlternativeId: 'slam-balls',
    busyAlternativeNote: 'Use a Slam Ball for overhead/rotational slams or perform Pallof Presses on the Dual Cable Machine.',
    defaultPrescription: { sets: 3, reps: '10 / side', restSeconds: 60 },
  },
  {
    id: 'olympic-bar',
    name: 'Conventional Olympic Barbell Deadlift',
    stationName: 'Olympic Bar',
    quantity: 1,
    unitLabel: '1x+ Bars',
    zone: 'Free Weights · L2',
    category: 'Free Weights',
    secondaryCategories: ['Back', 'Legs'],
    template: 'free-weight-lift',
    primaryMuscles: ['hamstrings', 'glutes', 'lower_back'],
    secondaryMuscles: ['quads', 'traps', 'lats', 'forearms', 'core'],
    setupChecklist: [
      'Use full-diameter Technogym bumper/20 kg plates so the bar sits at standard shin height (22.5 cm center).',
      'Walk up so the knurled bar bisects straight over the exact middle of your shoelaces (2–3 cm from shins).',
      'Lock barbell collars tightly onto both ends before pulling.',
    ],
    directions: {
      setupAndBracing:
        'Hinge to grip bar just outside knees, drop shins gently to kiss the bar, lift sternum, squeeze lats tight to pull slack out until plates lightly click.',
      eccentricPhase:
        'Reverse cleanly by pushing hips back first until the bar clears your knees, then bend knees to return plates smoothly to the mat.',
      tempo: '2-1-X-0',
      concentricPhase:
        'Leg-press the floor away straight vertically while dragging the bar along shins and thighs; finish by locking glutes forward.',
      breathingAndSqueeze:
        'Take a deep diaphragmatic breath before pulling, hold brace up past the knees, exhale softly at the top lockout, and never hyperextend your back.',
    },
    commonErrors: [
      {
        error: 'Bar drifting forward away from shins on liftoff',
        fix: 'Pack lats down hard before pulling ("squeeze oranges in your armpits") to pull the bar back into your body.',
      },
      {
        error: 'Yanking the bar off the ground without pulling slack first',
        fix: 'Build gentle 1-second tension until you hear the bar click against the top of the plate holes before driving legs.',
      },
    ],
    busyAlternativeId: 'dumbbells',
    busyAlternativeNote: 'Substitute heavy Dumbbell Romanian Deadlifts or Trap-style Kettlebell Deadlifts if the Olympic Bar is in use.',
    defaultPrescription: { sets: 4, reps: '5-6', restSeconds: 150 },
  },
  {
    id: 'slam-balls',
    name: 'Triple-Extension Overhead Ball Slam',
    stationName: 'Slam Balls',
    quantity: 1,
    unitLabel: '1x Set',
    zone: 'Functional Area · L2',
    category: 'Free Weights',
    secondaryCategories: ['Cardio', 'Accessories'],
    template: 'free-weight-lift',
    primaryMuscles: ['core', 'lats'],
    secondaryMuscles: ['quads', 'glutes', 'front_delts', 'cardio_system'],
    setupChecklist: [
      'Confirm you grabbed a dead-bounce rubber Slam Ball (not a bouncy Medicine Ball) so it won’t rebound into your face.',
      'Stand shoulder-width apart on rubber floor matting with generous clearance overhead.',
      'Keep chest proud and neutral head position before scooping the ball up.',
    ],
    directions: {
      setupAndBracing:
        'Squat slightly to grab the ball, brace your core, and drive rapidly through ankles, knees, and hips up overhead.',
      eccentricPhase:
        'Reach fully tall onto balls of the feet with ball overhead, ribs stacked down so your spine avoids over-arching.',
      tempo: 'Explosive Power',
      concentricPhase:
        'Snap hips down rapidly and hurl the ball aggressively straight between your feet using lats and braced abdominals.',
      breathingAndSqueeze:
        'Exhale forcefully during the slam, drop cleanly into a squat to catch/scoop the dead ball immediately, and reset breath.',
    },
    commonErrors: [
      {
        error: 'Rounding lower back excessively while picking up the ball',
        fix: 'Bend your knees into a clean squat stance between reps instead of collapsing forward with straight legs.',
      },
      {
        error: 'Using a bouncy Medicine Ball by mistake',
        fix: 'Test with a gentle chest-height drop first to verify zero rebound before going overhead.',
      },
    ],
    busyAlternativeId: 'battle-rope',
    busyAlternativeNote: 'Switch to the Battle Rope for alternating high-output upper-body/core conditioning waves.',
    defaultPrescription: { sets: 4, reps: '10-12 slams', restSeconds: 60 },
  },

  // ===================== CARDIO (7) =====================
  {
    id: 'technogym-stairmaster',
    name: 'Stairmaster Step-Mill Climb',
    stationName: 'Technogym Stairmaster',
    quantity: 1,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    secondaryCategories: ['Legs'],
    template: 'cardio-treadmill-stair',
    primaryMuscles: ['cardio_system', 'glutes'],
    secondaryMuscles: ['quads', 'hamstrings', 'calves', 'core'],
    setupChecklist: [
      'Hold stationary side rails firmly while stepping carefully onto the locked first step before pressing Quick Start.',
      'Set initial level low (Level 3–5) until your rhythm adapts to step height.',
      'Rest fingertips lightly on handrails for balance only—never lean your bodyweight onto your arms.',
    ],
    directions: {
      setupAndBracing:
        'Stand tall with a slight 5–10° forward athletic lean straight from your ankles, keeping eyes ahead rather than down at your shoes.',
      eccentricPhase:
        'Place your full foot (heel included) squarely on each step before transferring weight to avoid riding on tiptoes.',
      tempo: '50–70 steps/min',
      concentricPhase:
        'Drive steadily through the mid-foot and heel of the lead leg to squeeze your glutes upright on each climb.',
      breathingAndSqueeze:
        'Use smooth rhythmic nasal/mouth breathing matching 2–3 steps per inhale and 2–3 steps per exhale.',
    },
    commonErrors: [
      {
        error: 'Hanging heavily over the front console on forearms',
        fix: 'Drop the speed level by 2 notches so you maintain upright posture and glute/cardio workload.',
      },
      {
        error: 'Tip-toe stepping off the edge of each stair',
        fix: 'Step completely onto the flat tread so heels load evenly and calves do not cramp early.',
      },
    ],
    busyAlternativeId: 'technogym-treadmill',
    busyAlternativeNote: 'Use any of the 4x Technogym Treadmills set to 8–12% incline power-walk for strong glute and aerobic stimulus.',
    defaultPrescription: { sets: 1, reps: '15–20 min', restSeconds: 0 },
  },
  {
    id: 'technogym-rower',
    name: 'Ergometer Rowing (60/20/20 Drive)',
    stationName: 'Technogym Rower',
    quantity: 3,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    secondaryCategories: ['Back', 'Legs'],
    template: 'cardio-rower',
    primaryMuscles: ['cardio_system', 'quads', 'mid_back'],
    secondaryMuscles: ['glutes', 'hamstrings', 'lats', 'core'],
    setupChecklist: [
      'Adjust heel straps so the band crosses directly across the widest ball of your foot (shoelace base).',
      'Set air damper resistance to 4–6 for smooth realistic water drag rather than immediately maxing at 10.',
      'Hold handle cleanly shoulder-width with a relaxed overhand hook grip.',
    ],
    directions: {
      setupAndBracing:
        'At the catch, sit tall with shins vertical, arms straight, shoulders relaxed down, and torso hinged slightly forward (1 o’clock position).',
      eccentricPhase:
        'Recover in EXACT reverse order (Arms straight → Hips hinge forward → Knees bend smoothly), taking twice as long as the drive.',
      tempo: '1:2 Drive:Recover',
      concentricPhase:
        'Drive sequence: 60% Legs push away → 20% Hips lean to 11 o’clock → 20% Arms pull handle firmly to lower ribs.',
      breathingAndSqueeze:
        'Exhale briskly through the finish pull and inhale steadily while gliding gently back forward into the catch.',
    },
    commonErrors: [
      {
        error: 'Pulling with arms before legs finish extending',
        fix: 'Keep arms locked straight like cables until your knees are flat, then swing hips and pull.',
      },
      {
        error: 'Lifting the handle over bent knees during recovery',
        fix: 'Extend arms straight past knees BEFORE bending your legs back toward the flywheel.',
      },
    ],
    busyAlternativeId: 'technogym-elliptical',
    busyAlternativeNote: 'Move to one of the 4x Technogym Ellipticals for zero-impact full-body rhythmic aerobic output.',
    defaultPrescription: { sets: 1, reps: '2,000 m / 12 min', restSeconds: 0 },
  },
  {
    id: 'technogym-elliptical',
    name: 'Low-Impact Elliptical Cross-Trainer',
    stationName: 'Technogym Elliptical',
    quantity: 4,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    template: 'cardio-bike-elliptical',
    primaryMuscles: ['cardio_system'],
    secondaryMuscles: ['quads', 'glutes', 'hamstrings', 'mid_back', 'chest'],
    setupChecklist: [
      'Hold stationary handles firmly as you step onto the lowest pedal first.',
      'Position feet near the front edges of the oversized footbeds with heels grounded.',
      'Set resistance high enough so legs drive the wheel intentionally rather than spinning wildly.',
    ],
    directions: {
      setupAndBracing:
        'Stand vertically upright with relaxed shoulders, core braced lightly, and symmetrical grip on the moving upright poles.',
      eccentricPhase:
        'Allow the back pedal to sweep up cleanly without snapping knees backward or lifting heels aggressively.',
      tempo: '55–70 RPM',
      concentricPhase:
        'Push evenly through both mid-foot/heel pads while alternating push-pull torque smoothly through the upper-body levers.',
      breathingAndSqueeze:
        'Maintain conversational nasal breathing for Zone 2 endurance or hard rhythmic breaths on 1-minute intervals.',
    },
    commonErrors: [
      {
        error: 'Zero resistance causing knee bounce momentum',
        fix: 'Raise resistance to Level 6+ so every rotation demands crisp muscular control.',
      },
      {
        error: 'Standing on tiptoes causing numb feet',
        fix: 'Shift weight evenly down into your heels and relax your ankle flexion through every glide.',
      },
    ],
    busyAlternativeId: 'technogym-upright-bike',
    busyAlternativeNote: 'Step onto either of the 2x Technogym Upright Bikes or 4x Spin Bikes for smooth joint-friendly conditioning.',
    defaultPrescription: { sets: 1, reps: '20 min Zone 2', restSeconds: 0 },
  },
  {
    id: 'technogym-recumbent-bike',
    name: 'Back-Supported Recumbent Bike',
    stationName: 'Technogym Recumbent Bike',
    quantity: 1,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    template: 'cardio-bike-elliptical',
    primaryMuscles: ['cardio_system', 'quads'],
    secondaryMuscles: ['hamstrings', 'glutes', 'calves'],
    setupChecklist: [
      'Slide the bucket seat horizontally until your furthest pedal extension keeps a gentle 25–30° knee bend.',
      'Fasten both pedal straps snugly over the midfoot to prevent slipping at higher RPMs.',
      'Rest shoulder blades comfortably against the breathable mesh backrest.',
    ],
    directions: {
      setupAndBracing:
        'Grip the lower side handles lightly, brace abs gently, and keep hips centered evenly against the lumbar support.',
      eccentricPhase:
        'Maintain smooth circular pedal revolutions (no dead hammering at the top or stomping downward).',
      tempo: '75–90 RPM',
      concentricPhase:
        'Drive through the heel/mid-foot forward smoothly while keeping knees tracking straight ahead.',
      breathingAndSqueeze:
        'Breathe deeply and steadily through the nose during recovery aerobic sessions (Zone 2 heart rate).',
    },
    commonErrors: [
      {
        error: 'Seat positioned too close forcing deep knee shear',
        fix: 'Slide seat back 1–2 notches so knee flexion stays comfortable across the full 360° circle.',
      },
      {
        error: 'Hips sliding forward off the back pad',
        fix: 'Tighten pedal straps and lower resistance slightly so you push smoothly without shoving upward.',
      },
    ],
    busyAlternativeId: 'technogym-upright-bike',
    busyAlternativeNote: 'Move to one of the 2x Technogym Upright Bikes or 4x Spin Bikes.',
    defaultPrescription: { sets: 1, reps: '20–30 min', restSeconds: 0 },
  },
  {
    id: 'technogym-spin-bike',
    name: 'High-Cadence Spin Bike Intervals',
    stationName: 'Technogym Spin Bike',
    quantity: 4,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    template: 'cardio-bike-elliptical',
    primaryMuscles: ['cardio_system', 'quads'],
    secondaryMuscles: ['glutes', 'hamstrings', 'calves', 'core'],
    setupChecklist: [
      'Set saddle height directly level with your hip bone (ASIS) when standing beside the bike.',
      'Slide saddle fore/aft so kneecap hangs vertically over the pedal axle at the 3 o’clock pedal position.',
      'Position handlebars level with or slightly above saddle height for comfortable thoracic posture.',
    ],
    directions: {
      setupAndBracing:
        'Clip/strap shoes firmly, hinge slightly forward from the hips with soft elbows, and relax grip on the handlebars.',
      eccentricPhase:
        'Apply steady magnetic/friction drag so hips never bounce wildly in the saddle during fast sprints.',
      tempo: '80–100 RPM',
      concentricPhase:
        'Complete smooth circular strokes: press across the top, drive down mid-foot, scrape gently across bottom.',
      breathingAndSqueeze:
        'Try 30s hard effort / 60s easy flush breathing to build anaerobic capacity cleanly.',
    },
    commonErrors: [
      {
        error: 'Bouncing hips in the saddle at high cadence',
        fix: 'Increase resistance one quarter-turn to keep pedal tension smooth under your feet.',
      },
      {
        error: 'Saddle too low causing front-knee ache',
        fix: 'Raise the saddle post until the knee has a clean 25–30° soft bend at bottom dead center.',
      },
    ],
    busyAlternativeId: 'technogym-upright-bike',
    busyAlternativeNote: 'Swap to either of the 2x Technogym Upright Bikes or the Technogym Rower.',
    defaultPrescription: { sets: 8, reps: '30s hard / 60s easy', restSeconds: 0 },
  },
  {
    id: 'technogym-treadmill',
    name: 'Incline Walk & Running Treadmill',
    stationName: 'Technogym Treadmill',
    quantity: 4,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    template: 'cardio-treadmill-stair',
    primaryMuscles: ['cardio_system'],
    secondaryMuscles: ['glutes', 'quads', 'hamstrings', 'calves', 'core'],
    setupChecklist: [
      'Always clip the red magnetic safety lanyard onto your singlet or waistband before raising speed.',
      'Stand straddling the side rails first if belt motion is unfamiliar, then step calmly onto the center belt.',
      'Use 1% minimum incline for flat runs to mimic natural outdoor wind resistance.',
    ],
    directions: {
      setupAndBracing:
        'Gaze forward toward the upper display horizon, relax jaw and shoulders down, and bend elbows cleanly at 90°.',
      eccentricPhase:
        'Land softly with your foot striking nearly underneath your center of mass rather than far out ahead of your hips.',
      tempo: '170–180 spm run / 10% walk',
      concentricPhase:
        'Drive arms cleanly forward and back (not crossing midline) and push off smoothly through big toe and glute.',
      breathingAndSqueeze:
        'Sync steady rhythmic breaths (e.g., 3 steps inhale / 2 steps exhale) to sustain smooth aerobic efficiency.',
    },
    commonErrors: [
      {
        error: 'Hanging onto front console rails during incline walks',
        fix: 'Lower the incline or speed so hands swing naturally—holding rails reduces caloric output by ~25%.',
      },
      {
        error: 'Overstriding with loud heel crashes',
        fix: 'Quickly shorten stride length slightly so feet land quietly directly under your hips.',
      },
    ],
    busyAlternativeId: 'technogym-stairmaster',
    busyAlternativeNote: 'Switch to the Technogym Stairmaster or any of the 4x Technogym Ellipticals.',
    defaultPrescription: { sets: 1, reps: '20–30 min', restSeconds: 0 },
  },
  {
    id: 'technogym-upright-bike',
    name: 'Upright Ergometer Bike',
    stationName: 'Technogym Upright Bike',
    quantity: 2,
    zone: 'Cardio Deck · L2',
    category: 'Cardio',
    template: 'cardio-bike-elliptical',
    primaryMuscles: ['cardio_system', 'quads'],
    secondaryMuscles: ['hamstrings', 'glutes', 'calves'],
    setupChecklist: [
      'Raise seat until standing hip height matches seat crest, then verify a 25–30° soft knee bend at bottom pedal.',
      'Secure toe straps snugly over the ball of your foot without pinching toes.',
      'Select Quick Start or Constant HR / Zone 2 wattage target on console.',
    ],
    directions: {
      setupAndBracing:
        'Sit tall through your pelvis, brace lower core lightly, and keep elbows soft while resting hands gently on the ergonomic horns.',
      eccentricPhase:
        'Keep cadence fluid with even left-to-right wattage pressure through all quadrants of the crank circle.',
      tempo: '75–90 RPM',
      concentricPhase:
        'Press crisply across the bottom sweep to sustain constant flywheel momentum without lateral knee wobble.',
      breathingAndSqueeze:
        'Breathe smoothly and deeply through your diaphragm throughout the session.',
    },
    commonErrors: [
      {
        error: 'Knees flaring outward toward the side panels',
        fix: 'Cue knees brushing straight toward the top console as they climb up the stroke.',
      },
      {
        error: 'Shrugging shoulders into neck on hard wattage blocks',
        fix: 'Unclench hands gently off the grips and relax neck muscles.',
      },
    ],
    busyAlternativeId: 'technogym-spin-bike',
    busyAlternativeNote: 'Step straight over to one of the 4x Technogym Spin Bikes or the Recumbent Bike.',
    defaultPrescription: { sets: 1, reps: '20 min steady', restSeconds: 0 },
  },

  // ===================== ACCESSORIES & OTHER (10) =====================
  {
    id: 'sled-track',
    name: 'Turf Sled Drive & Backward Drag',
    stationName: 'Sled Track',
    quantity: 1,
    zone: 'Functional Turf · L2',
    category: 'Accessories',
    secondaryCategories: ['Legs', 'Cardio'],
    template: 'sled-push',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['calves', 'core', 'cardio_system'],
    setupChecklist: [
      'Check clear runway length down the turf lane before loading plates.',
      'Grip low horizontal handles for hip/glute drive or high vertical posts for upright knee/quad focus.',
      'Pull backward facing the sled with straps/handles for low-impact quad knee rehab/burn.',
    ],
    directions: {
      setupAndBracing:
        'Lock arms straight out, drop torso to a sharp 45° athletic sprint lean, tuck chin neutrally, and brace core rock-solid.',
      eccentricPhase:
        'Step crisply forward driving balls of the feet hard into the turf without crossing midline.',
      tempo: 'Steady Explosive March',
      concentricPhase:
        'Extend ankle, knee, and hip powerfully on every stride pushing the sled smoothly down the turf without pausing.',
      breathingAndSqueeze:
        'Short rhythmic power breaths while maintaining braced ribs and zero lumbar sag.',
    },
    commonErrors: [
      {
        error: 'Bending elbows during sled pushes wasting energy',
        fix: 'Lock arms rigidly straight against the poles so leg force transfers directly into the sled.',
      },
      {
        error: 'Hips rising vertically above the shoulders',
        fix: 'Stay low at a steady 45° forward angle and push backward against the turf.',
      },
    ],
    busyAlternativeId: 'technogym-treadmill',
    busyAlternativeNote: 'Use a high-incline dead-mill walk on a Technogym Treadmill or Plate-Loaded Leg Press.',
    defaultPrescription: { sets: 4, reps: '1 turf length (each way)', restSeconds: 90 },
  },
  {
    id: 'back-extension',
    name: '45° Back & Glute Extension',
    stationName: 'Back Extension',
    quantity: 1,
    zone: 'Core & Posterior · L2',
    category: 'Accessories',
    secondaryCategories: ['Legs', 'Back'],
    template: 'core-bench',
    primaryMuscles: ['glutes', 'hamstrings'],
    secondaryMuscles: ['lower_back', 'core'],
    setupChecklist: [
      'Set the thigh pad height directly below your hip creases (ASIS) so your torso can hinge cleanly downward without rounding lower back.',
      'Hook heels firmly underneath the lower calf pads with feet angled slightly outward (15–30°) to maximize glute leverage.',
      'Cross arms over chest or hug a light 5–10 kg Technogym plate flush to your sternum.',
    ],
    directions: {
      setupAndBracing:
        'Start aligned in a crisp straight line from head to heels, brace abdominals gently, and soften chin down to neutral.',
      eccentricPhase:
        'Hinge downward smoothly from the hips over 3 full seconds until torso points roughly perpendicular to your legs.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Drive hips solidly into the thigh pad while squeezing glutes hard to return to a neutral flat line (do not over-arch upward).',
      breathingAndSqueeze:
        'Inhale smoothly on the lower, exhale on the drive up, and hold a strong 1-second glute squeeze at straight alignment.',
    },
    commonErrors: [
      {
        error: 'Hyperextending lower back above horizontal line',
        fix: 'Stop immediately when ears, shoulders, hips, and ankles align in one straight ruler line.',
      },
      {
        error: 'Pad adjusted too high jamming right into the stomach',
        fix: 'Drop the pad pin 1–2 notches lower so hip creases fold freely over the top edge.',
      },
    ],
    busyAlternativeId: 'technogym-ghd',
    busyAlternativeNote: 'Switch directly to the Technogym GHD or perform Dumbbell RDLs.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },
  {
    id: 'sit-up-bench',
    name: 'Decline Bench Abdominal Crunch',
    stationName: 'Sit-Up Bench',
    quantity: 1,
    zone: 'Core & Posterior · L2',
    category: 'Accessories',
    template: 'core-bench',
    primaryMuscles: ['core'],
    secondaryMuscles: ['quads'],
    setupChecklist: [
      'Choose a gentle-to-moderate decline notch first before advancing steeper.',
      'Anchor both shins securely behind the padded ankle rollers without pulling aggressively with your hip flexors.',
      'Cross hands gently over collarbones or lightly graze ears—never yank behind the neck.',
    ],
    directions: {
      setupAndBracing:
        'Tilt pelvis slightly posteriorly (tuck tailbone gently under) to pre-load abdominals and keep lower back protected.',
      eccentricPhase:
        'Unroll vertebrae slowly down toward the pad over 3 full seconds while stopping right before shoulder blades crash onto the bench.',
      tempo: '3-1-1-1',
      concentricPhase:
        'Curl your sternum deliberately down toward your pelvis—flexing the spine smoothly without swinging hips up.',
      breathingAndSqueeze:
        'Exhale hard through the crunch peak to maximize abdominal compression, hold 1 second, and inhale calmly while lowering.',
    },
    commonErrors: [
      {
        error: 'Keeping spine rigid like a plank (working hip flexors instead)',
        fix: 'Think of curling ribcage closer to your belt buckle through thoracic flexion rather than pivoting solely at the hips.',
      },
      {
        error: 'Yanking the head violently upward with interlocked fingers',
        fix: 'Keep hands crossed softly over your chest and gaze softly upward toward the ceiling.',
      },
    ],
    busyAlternativeId: 'rig',
    busyAlternativeNote: 'Move to the Rig pull-up bar for Hanging Knee / Leg Raises or use a Stability Ball for crunches.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },
  {
    id: 'technogym-adjustable-bench',
    name: '30° Incline Dumbbell Press',
    stationName: 'Technogym Adjustable Bench',
    quantity: 4,
    zone: 'Free Weights · L2',
    category: 'Accessories',
    secondaryCategories: ['Chest', 'Shoulders'],
    template: 'bench-press',
    primaryMuscles: ['upper_chest', 'chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    setupChecklist: [
      'Set backrest pin cleanly to 30° (usually notch 2–3) for ideal upper-pec bias without overloading front delts.',
      'Flip the seat cushion one notch upward so your hips never slide forward during pressing.',
      'Double-check spring locking pins sit fully seated before picking up dumbbells.',
    ],
    directions: {
      setupAndBracing:
        'Kick dumbbells up onto shoulders with thighs, retract shoulder blades back and down into the pad, plant feet firmly flat with slight upper-back arch.',
      eccentricPhase:
        'Lower dumbbells smoothly over 3 seconds to chest level with elbows tucked 45–60° relative to your torso—feel a crisp upper-chest stretch.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Press upward in a gentle converging arc above your clavicles while keeping shoulders anchored flat onto the backrest.',
      breathingAndSqueeze:
        'Inhale descending, hold briefly in the deep stretch, exhale past mid-range, and avoid clanking the dumbbells together at lockout.',
    },
    commonErrors: [
      {
        error: 'Setting bench angle too steep (45–60°) turning it into a shoulder press',
        fix: 'Drop the backrest down to ~30° to maximize clavicular pectoral fiber recruitment.',
      },
      {
        error: 'Bouncing elbows straight out at 90° from the ribs',
        fix: 'Tuck elbows slightly forward to a safe 45–60° angle to protect the front shoulder capsule.',
      },
    ],
    busyAlternativeId: 'technogym-flat-bench',
    busyAlternativeNote: 'Move to either of the 2x Technogym Flat Benches or use the Pec Deck Fly / Dual Cable Machine.',
    defaultPrescription: { sets: 4, reps: '8-12', restSeconds: 90 },
  },
  {
    id: 'technogym-flat-bench',
    name: 'Flat Dumbbell Bench Press',
    stationName: 'Technogym Flat Bench',
    quantity: 2,
    zone: 'Free Weights · L2',
    category: 'Accessories',
    secondaryCategories: ['Chest', 'Free Weights'],
    template: 'bench-press',
    primaryMuscles: ['chest'],
    secondaryMuscles: ['front_delts', 'triceps'],
    setupChecklist: [
      'Confirm bench stability and clear walking lanes on both sides before picking up weights.',
      'Sit at edge of bench, rest dumbbells vertically on knees, and rock smoothly back onto the pad.',
      'Also ideal for 3-point Dumbbell Rows, Bulgarian Split Squats, or Skullcrushers.',
    ],
    directions: {
      setupAndBracing:
        'Pin shoulder blades firmly back and down together, plant heels aggressively flat to create mild leg drive, and stack wrists straight over elbows.',
      eccentricPhase:
        'Lower dumbbells in a calm 3-second path until handles reach outer chest line with forearms vertical.',
      tempo: '3-1-1-0',
      concentricPhase:
        'Press upward smoothly converging straight over mid-sternum without letting shoulder blades peel forward.',
      breathingAndSqueeze:
        'Exhale past the sticking point, stop softly just before bells touch to retain constant pectoral tension, and inhale down.',
    },
    commonErrors: [
      {
        error: 'Hips lifting off the bench during hard reps',
        fix: 'Glue glutes firmly onto the vinyl pad and drive knees gently outward to turn leg tension into torso stability.',
      },
      {
        error: 'Dropping wrists backward under the weight',
        fix: 'Keep knuckles stacked straight up toward the ceiling so force shoots directly down your forearms.',
      },
    ],
    busyAlternativeId: 'technogym-adjustable-bench',
    busyAlternativeNote: 'Lay any of the 4x Technogym Adjustable Benches flat (0°) for an identical pressing platform.',
    defaultPrescription: { sets: 4, reps: '8-12', restSeconds: 90 },
  },
  {
    id: 'rig',
    name: 'Rig Hanging Leg Raise / Pull-Up Bar',
    stationName: 'Rig',
    quantity: 1,
    zone: 'Functional Rig · L2',
    category: 'Accessories',
    secondaryCategories: ['Back'],
    template: 'functional-rig-acc',
    primaryMuscles: ['core'],
    secondaryMuscles: ['lats', 'forearms', 'biceps'],
    setupChecklist: [
      'Select bar height cleanly clear of floor space so legs hang straight down with toes hovering safely.',
      'Use full thumb-wrapped grip with chalk/dry hands for maximum bar control.',
      'Optional: bend knees first (Hanging Knee Raise) before progressing to straight-leg raises.',
    ],
    directions: {
      setupAndBracing:
        'Hang active—depress shoulder blades gently down away from ears and lightly engage glutes to cancel any pendulum swing.',
      eccentricPhase:
        'Unroll legs smoothly downward over 3 full seconds, bracing abs so your hips stop cleanly dead vertically beneath the bar.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Initiate by curling your pelvis upward toward your ribcage (posterior pelvic tilt) as legs lift smoothly above hip level.',
      breathingAndSqueeze:
        'Exhale forcefully during the pelvic curl, pause 1 second at top compression, and inhale calmly downward.',
    },
    commonErrors: [
      {
        error: 'Swinging wildly forward and back between repetitions',
        fix: 'Pause 1 full second at the bottom of every rep and avoid kicking your back downward to cheat momentum.',
      },
      {
        error: 'Raising straight legs only to 90° without curling pelvis',
        fix: 'Keep focus on bringing your knees/toes toward your chest by rounding your lower spine at the top.',
      },
    ],
    busyAlternativeId: 'sit-up-bench',
    busyAlternativeNote: 'Use the Sit-Up Bench or Technogym Assisted Pull-Up station (pad lowered out of the way).',
    defaultPrescription: { sets: 3, reps: '10-12', restSeconds: 60 },
  },
  {
    id: 'battle-rope',
    name: 'Alternating Battle Rope Waves',
    stationName: 'Battle Rope',
    quantity: 1,
    zone: 'Functional Turf · L2',
    category: 'Accessories',
    secondaryCategories: ['Cardio', 'Shoulders'],
    template: 'functional-rig-acc',
    primaryMuscles: ['cardio_system', 'front_delts'],
    secondaryMuscles: ['core', 'forearms', 'quads', 'glutes'],
    setupChecklist: [
      'Check anchor point securely strapped around the base post before backing up to remove excess slack.',
      'Maintain a tiny wave slack—pulling the rope guitar-tight kills wave travel.',
      'Grip rope handles firmly with neutral thumbs facing inward or upward.',
    ],
    directions: {
      setupAndBracing:
        'Drop into an athletic quarter-squat stance (hips back, flat spine, chest lifted, knees soft) and brace abs hard.',
      eccentricPhase:
        'Alternate driving left and right arms rapidly up and down with crisp wrist flicks to send continuous waves down to the anchor.',
      tempo: 'Fast Continuous Wave',
      concentricPhase:
        'Keep shoulders packed down and hips motionless—power stems from shoulder flexion/extension grounded through braced legs.',
      breathingAndSqueeze:
        'Do not hold your breath; maintain sharp rhythmic exhale bursts every 2–3 waves.',
    },
    commonErrors: [
      {
        error: 'Standing completely upright with locked knees',
        fix: 'Sink into an athletic half-squat stance to stabilize lower-back forces and recruit glutes and quads.',
      },
      {
        error: 'Waves dying out halfway down the rope',
        fix: 'Take one small step forward toward the anchor so slack flows smoothly all the way to the post.',
      },
    ],
    busyAlternativeId: 'slam-balls',
    busyAlternativeNote: 'Use a Slam Ball or Technogym Rower for high-output conditioning intervals.',
    defaultPrescription: { sets: 4, reps: '30s work / 30s rest', restSeconds: 30 },
  },
  {
    id: 'bosu-ball',
    name: 'BOSU Single-Leg Balance & Plank Hold',
    stationName: 'BOSU Ball',
    quantity: 1,
    zone: 'Functional Area · L2',
    category: 'Accessories',
    template: 'functional-rig-acc',
    primaryMuscles: ['core'],
    secondaryMuscles: ['quads', 'glutes', 'calves', 'front_delts'],
    setupChecklist: [
      'Place BOSU on dry rubber matting (never wet surfaces) with generous clearance around you.',
      'Use dome-side up for single-leg proprioception or flip flat-side up for unstable forearm planks/push-ups.',
      'Double-check inflation firmness before stepping vertically onto the center ring.',
    ],
    directions: {
      setupAndBracing:
        'Step slowly onto the dead center ring with soft knee bend (or place forearms parallel across the flat top), brace core, and stack ribs over hips.',
      eccentricPhase:
        'Control subtle micro-wobbles smoothly through the ankle, hip, and deep abdominal stabilizers—never rush off the dome.',
      tempo: 'Controlled Isometric Hold',
      concentricPhase:
        'Maintain active floor-grabbing foot pressure or steady pushing pressure through forearms keeping hips square and level.',
      breathingAndSqueeze:
        'Keep calm, smooth 4-second nasal inhales and 4-second exhales while holding strict neutral posture.',
    },
    commonErrors: [
      {
        error: 'Holding heavy barbell/dumbbell overhead loads on BOSU',
        fix: 'Keep BOSU strictly for bodyweight stability and light balance rehab—train heavy strength on stable ground.',
      },
      {
        error: 'Hips sagging downward toward the floor during planks',
        fix: 'Tuck tailbone gently under and squeeze quads and glutes together to keep a flat plank line.',
      },
    ],
    busyAlternativeId: 'stability-ball',
    busyAlternativeNote: 'Grab the Stability Ball for Stir-the-Pot forearm planks or Dead-Bug core stabilization.',
    defaultPrescription: { sets: 3, reps: '40s / side or hold', restSeconds: 45 },
  },
  {
    id: 'plyo-box',
    name: 'Soft-Landing Countermovement Box Jump',
    stationName: 'Plyo Box',
    quantity: 1,
    zone: 'Functional Turf · L2',
    category: 'Accessories',
    secondaryCategories: ['Legs', 'Cardio'],
    template: 'functional-rig-acc',
    primaryMuscles: ['quads', 'glutes'],
    secondaryMuscles: ['hamstrings', 'calves', 'core', 'cardio_system'],
    setupChecklist: [
      'Rotate soft-foam or wood Plyo Box to a height you can land on with hips comfortably above knees (no tucked emergency landings).',
      'Stand 25–35 cm back facing squarely on flat rubber turf—never jump over cluttered mats.',
      'Step carefully down one foot at a time between every rep (do not rebound backward off high boxes).',
    ],
    directions: {
      setupAndBracing:
        'Start athletic with feet hip-width apart, arms raised tall, ribs stacked gently down over hips.',
      eccentricPhase:
        'Snap arms quickly back alongside hips while dipping swiftly into a shallow quarter-squat to load elastic stretch energy.',
      tempo: 'Explosive Jump · Quiet Land',
      concentricPhase:
        'Drive knees, hips, and ankles explosively upward while swinging arms forward; land whisper-quiet with both flat feet completely on top.',
      breathingAndSqueeze:
        'Exhale briskly through takeoff, absorb impact through bent hips/knees silently, stand completely upright on top, then step down safely.',
    },
    commonErrors: [
      {
        error: 'Jumping straight back down off a high box risking Achilles strain',
        fix: 'Always step down deliberately one foot at a time onto the floor and reset.',
      },
      {
        error: 'Stomping heavily with locked straight legs on landing',
        fix: 'Cue landing like a ninja ("whisper-quiet") absorbing shock cleanly into glutes and quads.',
      },
    ],
    busyAlternativeId: 'kettlebells',
    busyAlternativeNote: 'Substitute Kettlebell Hinge Swings or Slam Ball Throws for crisp explosive triple-extension power.',
    defaultPrescription: { sets: 4, reps: '5-6 crisp jumps', restSeconds: 90 },
  },
  {
    id: 'stability-ball',
    name: 'Stability Ball Hamstring Curl & Core Hold',
    stationName: 'Stability Ball',
    quantity: 1,
    zone: 'Functional Area · L2',
    category: 'Accessories',
    secondaryCategories: ['Legs'],
    template: 'functional-rig-acc',
    primaryMuscles: ['hamstrings', 'core'],
    secondaryMuscles: ['glutes', 'lower_back'],
    setupChecklist: [
      'Grab a firm Swiss ball sized cleanly to your height (55–65 cm for most adults) on dry non-slip flooring.',
      'Lie supine on a mat with arms spread out 45° palms down for lateral stability.',
      'Rest both lower calves and heels solidly across the center crown of the ball.',
    ],
    directions: {
      setupAndBracing:
        'Drive heels straight down into the ball to lift hips into a firm straight bridge line—squeeze glutes and lock core tight.',
      eccentricPhase:
        'Extend legs smoothly back out over 3 full seconds while keeping hips elevated hovering well off the mat.',
      tempo: '3-0-1-1',
      concentricPhase:
        'Curl heels explosively yet smoothly toward your glutes while simultaneously rising hips tall into a straight knee-to-shoulder bridge.',
      breathingAndSqueeze:
        'Exhale during the curl-in, hold a razor-sharp 1-second hamstring & glute squeeze, and inhale cleanly on the roll-out.',
    },
    commonErrors: [
      {
        error: 'Dropping hips down to the floor while curling heels in',
        fix: 'Keep glutes squeezed tall at peak flexion so knees, hips, and shoulders remain aligned in one straight ramp.',
      },
      {
        error: 'Ball rolling wildly sideways due to uneven heel push',
        fix: 'Press heels straight down evenly into the ball crown and widen arms 45° on the floor for calm balance.',
      },
    ],
    busyAlternativeId: 'technogym-lying-leg-curl',
    busyAlternativeNote: 'Switch directly to the Technogym Lying Leg Curl or Technogym GHD for heavy loaded hamstring curls.',
    defaultPrescription: { sets: 3, reps: '12-15', restSeconds: 60 },
  },
];

export const EXERCISE_MAP: Record<string, ExerciseGuide> = Object.fromEntries(
  PUNGGOL_EXERCISES.map((ex) => [ex.id, ex]),
);

export const TOTAL_EQUIPMENT_UNITS = PUNGGOL_EXERCISES.reduce(
  (sum, ex) => sum + ex.quantity,
  0,
);
