export const BUTTONS = {
  CLICK_ME: 'Click Me',
  PRIMARY: 'Primary',
  DISABLED: 'Disabled',
  DOUBLE_CLICK: 'Double Click',
  RIGHT_CLICK: 'Right Click',
} as const;

export const BUTTON_MESSAGES = {
  CLICK_ME: 'Button clicked',
  PRIMARY: 'Primary button clicked',
  DOUBLE_CLICK: 'Double click detected',
  RIGHT_CLICK: 'Right click detected',
} as const;

export const BUTTON_ACTIONS = {
  CLICK: 'click',
  PRIMARY_CLICK: 'primaryClick',
  DISABLED_CLICK: 'disabled',
  DOUBLE_CLICK: 'doubleClick',
  RIGHT_CLICK: 'rightClick',
} as const;
