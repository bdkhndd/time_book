import {commonColor} from './colors';

const SEMI_FONT_16 = {
  p: {
    color: commonColor.white,
    fontWeight: '600', // Set the font weight for the <p> tag
    fontSize: 16,
  }, // Set the color for the <p> tag

  u: {textDecorationLine: 'underline'},
};
const M_FONT_14 = {
  p: {
    color: commonColor.grayScale9,
    fontWeight: '500', // Set the font weight for the <p> tag
    fontSize: 14,
  }, // Set the color for the <p> tag

  u: {textDecorationLine: 'underline'},
};
const R_FONT_14_POST = {
  p: {
    color: commonColor.grayScale700,
    fontWeight: '400', // Set the font weight for the <p> tag
    fontSize: 14,
  }, // Set the color for the <p> tag

  u: {textDecorationLine: 'underline'},
  span: {color: commonColor.green500}, // Style for the span tag (hashtag)
};
const R_FONT_14_400 = {
  p: {
    fontFamily: 'SFProRounded-Regular',
    color: commonColor.grayScale700,
    fontWeight: '400', // Set the font weight for the <p> tag
    fontSize: 14,
  }, // Set the color for the <p> tag

  u: {textDecorationLine: 'underline'},
};

export {SEMI_FONT_16, M_FONT_14, R_FONT_14_400, R_FONT_14_POST};
