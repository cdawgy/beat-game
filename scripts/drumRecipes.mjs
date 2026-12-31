const skins = 'Membranophones/Struck Membranophones/'
const struck = 'Idiophones/Struck Idiophones/'
const hit = (path, shape = {}) => ({ from: 'vcsl', path, ...shape })
const newKick = (take, shape) => hit(`${skins}Bass Drum 1/BDrumNew_hit_v7_rr${take}_Sum`, shape)
const deepKick = (shape) => hit(`${skins}Bass Drum 2/bassdrum_hit_ff`, shape)
const snareTwo = (label, shape) => hit(`${skins}Snare Drum, Modern 1/Snare2_${label}_Mid`, shape)
const snareThree = (label, shape) => hit(`${skins}Snare Drum, Modern 2/Snare3M_${label}_Mid`, shape)
const snareFour = (label, shape) => hit(`${skins}Snare Drum, Modern 3/Snare4_${label}_Mid`, shape)
const oldSnare = (label, shape) => hit(`${skins}Legacy Snares/drum1/snare1_${label}`, shape)
const ropeSnare = (take, shape) => hit(`${skins}Snare Drum, Rope Tension/Low/RopeSnare_low_sn_Main_vl3_rr${take}`, shape)
const clap = (take, shape) => hit(`${struck}Claps/Clap_rr${take}`, shape)
const hat = (label, shape) => hit(`${struck}Hi-Hat Cymbal/HiHat_${label}_Mid`, { highpass: 450, ...shape })
const cymbal = (label, shape) => hit(`${struck}Suspended Cymbal 2/susCymb2_hit_${label}`, { highpass: 380, ...shape })
const conga = (label) => hit(`${skins}Conga/${label}_Sum`)
const bongo = (label) => hit(`${skins}Bongos/${label}_Mid`)

const bothTakes = (recipe) => [1, 2].map(recipe)

export const drumRecipes = [
  { name: 'kickGarage', seconds: 0.3, drive: 1.6, takes: bothTakes((take) => [newKick(take, { highpass: 50, decay: 0.12 }), { sweep: [170, 54], falls: 0.035, decay: 0.12, gain: 0.8 }]) },
  { name: 'kickHouse', seconds: 0.34, drive: 2.4, takes: bothTakes((take) => [newKick(take, { speed: 1.1, highpass: 60, decay: 0.1 }), { sweep: [230, 50], falls: 0.04, decay: 0.17, gain: 1 }]) },
  { name: 'kickBreak', seconds: 0.26, drive: 2.6, lowpass: 7500, bits: 10, takes: [
    [newKick(1, { speed: 1.18, decay: 0.11 }), { sweep: [150, 68], falls: 0.03, decay: 0.075, gain: 0.55 }],
    [newKick(2, { speed: 1.12, decay: 0.12 }), { sweep: [150, 66], falls: 0.03, decay: 0.075, gain: 0.55 }],
    [newKick(1, { speed: 1.3, decay: 0.09 }), { sweep: [160, 74], falls: 0.03, decay: 0.06, gain: 0.45 }],
  ] },
  { name: 'kickDeep', seconds: 0.4, drive: 2.2, takes: bothTakes((take) => [deepKick({ speed: 1.25, lowpass: 900, decay: 0.16, gain: 0.7 }), newKick(take, { highpass: 180, decay: 0.05, gain: 0.8 }), { sweep: [240, 47], falls: 0.035, decay: 0.2, gain: 0.95 }]) },
  { name: 'kickHard', seconds: 0.3, drive: 6, takes: bothTakes((take) => [newKick(take, { speed: 1.2, highpass: 90, decay: 0.06 }), { sweep: [330, 57], falls: 0.045, decay: 0.17, gain: 1.1 }]) },
  { name: 'snareBreak', seconds: 0.3, drive: 2.2, lowpass: 9500, bits: 10, takes: [
    [snareTwo('HitSN_v9_rr1', { speed: 1.14, highpass: 130 }), oldSnare('fff_rr1', { speed: 1.2, highpass: 160, gain: 0.6 })],
    [snareTwo('HitSN_v9_rr2', { speed: 1.12, highpass: 130 }), oldSnare('fff_rr2', { speed: 1.22, highpass: 160, gain: 0.6 })],
    [snareTwo('HitSN_v7_rr1', { speed: 1.16, highpass: 130 }), oldSnare('ff_rr1', { speed: 1.2, highpass: 160, gain: 0.6 })],
  ] },
  { name: 'snareSoft', seconds: 0.16, drive: 1.6, lowpass: 9000, bits: 10, takes: [
    [snareTwo('HitSN_v3_rr1', { speed: 1.15, highpass: 170 })],
    [snareTwo('HitSN_v3_rr2', { speed: 1.12, highpass: 170 })],
    [snareThree('HitSN_v2_rr1', { speed: 1.1, highpass: 170 })],
    [snareThree('HitSN_v2_rr2', { speed: 1.14, highpass: 170 })],
  ] },
  { name: 'snareGarage', seconds: 0.2, drive: 1.8, takes: [
    [snareFour('rimshot_v4_rr1', { speed: 1.12, highpass: 220, decay: 0.09 }), clap(1, { highpass: 500, gain: 0.7, decay: 0.09 })],
    [snareFour('rimshot_v4_rr2', { speed: 1.12, highpass: 220, decay: 0.09 }), clap(4, { highpass: 500, gain: 0.7, decay: 0.09 })],
  ] },
  { name: 'snareDub', seconds: 0.6, drive: 3, takes: [
    [ropeSnare(1, { speed: 1.05, highpass: 110 }), snareTwo('HitSN_v9_rr1', { speed: 0.95, highpass: 300, gain: 0.7 }), clap(2, { highpass: 700, gain: 0.8, delay: 0.004 }), { sweep: [290, 195], falls: 0.02, decay: 0.1, gain: 0.6 }],
    [ropeSnare(3, { speed: 1.05, highpass: 110 }), snareTwo('HitSN_v9_rr2', { speed: 0.95, highpass: 300, gain: 0.7 }), clap(5, { highpass: 700, gain: 0.8, delay: 0.004 }), { sweep: [290, 195], falls: 0.02, decay: 0.1, gain: 0.6 }],
  ] },
  { name: 'snareSteel', seconds: 0.32, drive: 3.4, takes: [
    [snareFour('HitSN_v5_rr1', { speed: 1.06, highpass: 150 }), hit(`${struck}Brake Drum/BrakeDrum1_Hammer_v3_rr1_Mid`, { speed: 1.3, highpass: 1400, decay: 0.06, gain: 0.35 }), { sweep: [330, 205], falls: 0.018, decay: 0.07, gain: 0.7 }],
    [snareFour('HitSN_v5_rr2', { speed: 1.06, highpass: 150 }), hit(`${struck}Brake Drum/BrakeDrum2_Hammer3_v3_rr1_Mid`, { speed: 1.4, highpass: 1400, decay: 0.06, gain: 0.35 }), { sweep: [330, 205], falls: 0.018, decay: 0.07, gain: 0.7 }],
  ] },
  { name: 'snarePop', seconds: 0.24, drive: 2.4, takes: [
    [snareThree('HitSN_v5_rr1', { speed: 1.3, highpass: 190, decay: 0.13 }), clap(3, { highpass: 900, gain: 0.45 })],
    [snareThree('HitSN_v5_rr2', { speed: 1.3, highpass: 190, decay: 0.13 }), clap(6, { highpass: 900, gain: 0.45 })],
  ] },
  { name: 'rimClick', seconds: 0.14, drive: 1.4, takes: [[snareFour('Xstick_v2_rr1', { speed: 1.1, highpass: 260 })], [snareFour('Xstick_v2_rr2', { speed: 1.1, highpass: 260 })], [snareThree('Xstick_v2_rr1', { speed: 1.15, highpass: 260 })]] },
  { name: 'clapWide', seconds: 0.3, drive: 1.8, takes: [
    [clap(1, { highpass: 420 }), clap(3, { highpass: 600, delay: 0.011, gain: 0.8 }), clap(5, { highpass: 600, delay: 0.022, gain: 0.9 })],
    [clap(2, { highpass: 420 }), clap(4, { highpass: 600, delay: 0.012, gain: 0.8 }), clap(6, { highpass: 600, delay: 0.021, gain: 0.9 })],
  ] },
  { name: 'hatTight', seconds: 0.085, drive: 1.3, takes: ['HitC_v4_rr1', 'HitC_v4_rr2', 'HitC_v3_rr1', 'HitC_v3_rr2', 'HitC_v2_rr1'].map((label) => [hat(label, { decay: 0.035 })]) },
  { name: 'hatOpen', seconds: 0.34, drive: 1.3, takes: ['HitO_rr1', 'HitO_rr2', 'HitLoose_rr2'].map((label) => [hat(label, { decay: 0.16 })]) },
  { name: 'ride', seconds: 0.75, drive: 1.2, takes: [[cymbal('stick_mf1', { decay: 0.3 })], [cymbal('stick_mp1', { decay: 0.3 })], [cymbal('bell_f1', { decay: 0.35 })]] },
  { name: 'conga', seconds: 0.34, drive: 1.3, takes: ['Quinto_HitN_v3_rr1', 'Conga_HitN_v3_rr1', 'Tumba_HitN_v4_rr1', 'Quinto_HitFM1_v2_rr1'].map((label) => [conga(label)]) },
  { name: 'bongo', seconds: 0.22, drive: 1.3, takes: ['BongoH_Hit1_v3_rr1', 'BongoL_Hit1_v3_rr1', 'BongoH_HitMuted1_v3_rr1'].map((label) => [bongo(label)]) },
  { name: 'cowbell', seconds: 0.2, drive: 1.3, takes: ['Cowbell1_Normal_v3_rr1', 'Cowbell2_Muted_v3_rr1'].map((label) => [hit(`${struck}Cowbells/${label}_Mid`, { highpass: 350 })]) },
  { name: 'woodblock', seconds: 0.14, drive: 1.2, takes: ['wood_click_ff', 'wood_click2_mp'].map((label) => [hit(`${struck}Woodblock/${label}`)]) },
  { name: 'cabasa', seconds: 0.13, drive: 1.2, takes: ['Hit_rr1', 'Rub_v2_rr1'].map((label) => [hit(`${struck}Cabasa/Cabasa1_${label}_Mid`, { highpass: 600 })]) },
]
