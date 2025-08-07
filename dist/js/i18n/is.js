/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nis = factory());
})(this, (function () { 'use strict';

  // Icelandic
    var is = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Vinsamlegast styttið texta um ' + overChars + ' staf';

        if (overChars <= 1) {
          return message;
        }

        return message + 'i';
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Vinsamlegast skrifið ' + remainingChars + ' staf';

        if (remainingChars > 1) {
          message += 'i';
        }

        message += ' í viðbót';

        return message;
      },
      loadingMore: function () {
        return 'Sæki fleiri niðurstöður…';
      },
      maximumSelected: function (args) {
        return 'Þú getur aðeins valið ' + args.maximum + ' atriði';
      },
      noResults: function () {
        return 'Ekkert fannst';
      },
      searching: function () {
        return 'Leita…';
      },
      removeAllItems: function () {
        return 'Fjarlægðu öll atriði';
      }
    };

  return is;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
