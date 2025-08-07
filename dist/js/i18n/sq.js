/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nsq = factory());
})(this, (function () { 'use strict';

  // Albanian
    var sq = {
      errorLoading: function () {
        return 'Rezultatet nuk mund të ngarkoheshin.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Të lutem fshi ' + overChars + ' karakter';

        if (overChars != 1) {
          message += 'e';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Të lutem shkruaj ' + remainingChars + 
            ' ose më shumë karaktere';

        return message;
      },
      loadingMore: function () {
        return 'Duke ngarkuar më shumë rezultate…';
      },
      maximumSelected: function (args) {
        var message = 'Mund të zgjedhësh vetëm ' + args.maximum + ' element';

        if (args.maximum != 1) {
          message += 'e';
        }

        return message;
      },
      noResults: function () {
        return 'Nuk u gjet asnjë rezultat';
      },
      searching: function () {
        return 'Duke kërkuar…';
      },
      removeAllItems: function () {
        return 'Hiq të gjitha sendet';
      }
    };

  return sq;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
