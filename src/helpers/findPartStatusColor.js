import {COLORS, PART_STATUS} from '@constants';

export function findPartStatusColor(state) {
  let color = COLORS.BLACK;
  if (state === PART_STATUS.RECEIVED) {
    color = COLORS.BLUE;
  } else if (state === PART_STATUS.IOU) {
    color = COLORS.RED;
  } else if (state === PART_STATUS.BACK_ORDERED) {
    color = COLORS.GREEN;
  } else if (state === PART_STATUS.PURCHASED) {
    color = COLORS.YELLOW;
  }
  return color;
}
