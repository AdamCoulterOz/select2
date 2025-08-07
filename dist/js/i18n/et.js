/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18net = factory());
})(this, (function () { 'use strict';

  // Estonian
    var et = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Sisesta ' + overChars + ' täht';

        if (overChars != 1) {
          message += 'e';
        }

        message += ' vähem';

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Sisesta ' + remainingChars + ' täht';

        if (remainingChars != 1) {
          message += 'e';
        }

        message += ' rohkem';

        return message;
      },
      loadingMore: function () {
        return 'Laen tulemusi…';
      },
      maximumSelected: function (args) {
        var message = 'Saad vaid ' + args.maximum + ' tulemus';

        if (args.maximum == 1) {
          message += 'e';
        } else {
          message += 't';
        }

        message += ' valida';

        return message;
      },
      noResults: function () {
        return 'Tulemused puuduvad';
      },
      searching: function () {
        return 'Otsin…';
      },
      removeAllItems: function () {
        return 'Eemalda kõik esemed';
      }
    };

  return et;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
