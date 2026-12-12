const picker = document.querySelector('.service-picker');
const pickerTrigger = picker.querySelector('summary');
const pickerLinks = picker.querySelector('nav');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
let pickerAnimation;

function setPickerOpen(open) {
  pickerAnimation?.cancel();
  pickerAnimation = null;
  if (open) picker.open = true;
  pickerLinks.inert = !open;
  if (motionPreference.matches || !pickerLinks.animate) {
    picker.open = open;
    return;
  }
  const closed = {opacity: 0, transform: 'translateY(-5px)'};
  const shown = {opacity: 1, transform: 'translateY(0)'};
  pickerAnimation = pickerLinks.animate(open ? [closed, shown] : [shown, closed], {
    duration: open ? 160 : 120,
    easing: 'ease-out'
  });
  pickerAnimation.onfinish = () => {
    picker.open = open;
    pickerAnimation = null;
  };
}

pickerTrigger.addEventListener('click', event => {
  event.preventDefault();
  setPickerOpen(!picker.open || pickerLinks.inert);
});

function dismissPicker(event) {
  if (picker.open && !pickerLinks.inert && !picker.contains(event.target)) setPickerOpen(false);
}
document.addEventListener('pointerdown', dismissPicker);
document.addEventListener('focusin', dismissPicker);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && picker.open && !pickerLinks.inert) {
    pickerTrigger.focus({preventScroll: true});
    setPickerOpen(false);
  }
});
window.addEventListener('pageshow', event => {
  if (event.persisted) {
    pickerAnimation?.cancel();
    picker.open = false;
    pickerLinks.inert = false;
  }
});
