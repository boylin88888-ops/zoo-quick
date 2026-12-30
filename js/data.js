// 每個小挑戰的文字。展區名稱與動物名稱依動物園官網；秒數、度數是遊戲設定值。出處見 docs/design.md
import { t as T } from './i18n.js?v=2';
const PENG = T('企鵝館', 'Penguin House'), PANDA = T('大貓熊館', 'Giant Panda House'), KOALA = T('無尾熊館', 'Koala House'), AFR = T('非洲動物區', 'African Animal Area'), TW = T('臺灣動物區', 'Formosan Animal Area');
export const INFO = {
  lights: { time: 5, place: KOALA, cmd: T('關燈！', 'Lights off!'), how: T('點亮著的燈', 'Tap every lit lamp'), tip: T('沒人用的燈隨手關。無尾熊每天睡覺加休息約 17～20 小時，也不需要大燈。', 'Switch off lights nobody needs. Koalas sleep and rest 17–20 hours a day.') },
  plug: { time: 5, place: PANDA, cmd: T('拔插頭！', 'Unplug!'), how: T('把插頭往下拉', 'Pull the plugs down'), tip: T('電器關了，插著還是會耗一點待機電力。久沒用就拔掉。', 'Many devices still sip power when off. Unplug what you rarely use.') },
  tap: { time: 6.5, place: AFR, cmd: T('關緊！', 'Shut it tight!'), how: T('繞圈圈轉水龍頭', 'Draw circles to turn the tap'), tip: T('自來水要用電才能淨化和送到家裡，省水也是省電。', 'Cleaning and pumping water takes electricity, so saving water saves power.') },
  curtain: { time: 5, place: PANDA, cmd: T('拉窗簾！', 'Block the sun!'), how: T('把窗簾拉到底', 'Drag the curtains shut'), tip: T('擋住大太陽，房間不會那麼熱，冷氣就少吹一點。', 'Keep the hot sun out and the air conditioner works less.') },
  fridge: { time: 6.5, place: PENG, cmd: T('關冰箱！', 'Shut the fridge!'), how: T('企鵝走開時，往右推門', 'Push the door right when the penguin is out'), tip: T('冰箱門開著，冷氣一直跑掉。想好要拿什麼再打開。', 'Cold air pours out of an open fridge. Decide what you want before you open it.') },
  dial: { time: 6, place: PENG, cmd: T('調到剛好！', 'Just right!'), how: T('拖到綠色的 10～12°C，停一下', 'Drag to the green 10–12°C and hold'), tip: T('媒體引述園方：國王企鵝的室內約 10～12°C。該冷的要冷，但不用更冷。', 'News reports quoting the zoo say king penguins live at about 10–12°C. Cool enough is enough.') },
  solar: { time: 7, place: AFR, cmd: T('擦乾淨！', 'Wipe it clean!'), how: T('用手指擦太陽能板', 'Rub the dirt off the solar panel'), tip: T('太陽能板髒了，曬到的光變少，發的電也變少。', 'A dirty solar panel catches less light and makes less power.') },
  heat: { time: 7, hold: 1, place: PENG, cmd: T('擋住熱氣！', 'Block the heat!'), how: T('左右拖動藍色的空氣門', 'Slide the blue air curtain'), tip: T('空氣門吹出一道風牆，不讓熱氣進來。園方的節電工作也包括增設空氣門。', 'An air curtain keeps hot air out. The real zoo has added them to save power, too.') },
  led: { time: 7, place: TW, cmd: T('換 LED！', 'Go LED!'), how: T('拖走舊燈泡，再裝上 LED', 'Drag the old bulb off, then fit the LED'), tip: T('園方在 2024 年下半年把 142 盞螢光燈換成 LED，估計每年省約 5,183 度電。', 'In late 2024 the zoo swapped 142 fluorescent lamps for LEDs, saving an estimated 5,183 kWh a year.') },
  pick: { time: 4.5, place: TW, cmd: T('選最省電！', 'Pick the saver!'), how: T('點閃電最少的電扇', 'Tap the fan with the fewest bolts'), tip: T('買電器先看能源效率標示，級數越小越省電。', 'Check the energy label before you buy. In Taiwan, grade 1 saves the most.') },
  charge: { time: 6, place: T('遊客列車', 'Visitor Train'), cmd: T('充飽就拔！', 'Full? Unplug!'), how: T('充到綠色時點一下', 'Tap when the bar is in the green'), tip: T('園方說遊客列車是園內最大的耗能工具，計畫逐步換新。', 'The zoo says its visitor trains use the most energy of all, and it plans to renew them.') },
  boss: { time: 13, hold: 1, place: T('全園用電尖峰', 'Zoo-wide peak hour'), cmd: T('別讓它爆表！', 'Stay low!'), how: T('關掉發紅光的，有企鵝的不能關', 'Keep the meter low: tap the red ones, never the penguins'), tip: T('用電尖峰時，先關用不到的，把電留給真的需要的地方。', 'At peak hours, switch off what you do not need and leave power for what matters.') },
};
export const ORDER = ['lights', 'plug', 'tap', 'curtain', 'fridge', 'dial', 'solar', 'heat', 'led', 'pick', 'charge'];
export const BOSS_EVERY = 8, GOAL = 24, LIVES = 3;
