/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18neo = factory());
})(this, (function () { 'use strict';

  // Esperanto
    var eo = {
      errorLoading: function () {
        return 'La rezultoj ne povas esti ŝargitaj.';
      },
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Bonvolu forigi ' + overChars + ' signo';

        if (overChars == 1) {
          message += 'n';
        } else {
          message += 'jn';
        }

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Bv. enigi ' + remainingChars + ' aŭ pli multajn signojn';

        return message;
      },
      loadingMore: function () {
        return 'Ŝargado de pliaj rezultoj…';
      },
      maximumSelected: function (args) {
        var message = 'Vi povas elekti nur ' + args.maximum + ' ero';

        if (args.maximum == 1) {
          message += 'n';
        } else {
          message += 'jn';
        }

        return message;
      },
      noResults: function () {
        return 'Neniuj rezultoj trovitaj';
      },
      searching: function () {
        return 'Serĉado…';
      },
      removeAllItems: function () {
        return 'Forigi ĉiujn erojn';
      }
    };

  return eo;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
