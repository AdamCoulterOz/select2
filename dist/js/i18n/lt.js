/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nlt = factory());
})(this, (function () { 'use strict';

  // rules from
    // http://www.unicode.org/cldr/charts/latest/supplemental/language_plural_rules.html#lt
    function ending(count, one, few, other) {
      if (count % 10 === 1 && (count % 100 < 11 || count % 100 > 19)) {
        return one;
      } else if (
        (count % 10 >= 2 && count % 10 <= 9) &&
        (count % 100 < 11 || count % 100 > 19)) {
        return few;
      } else {
        return other;
      }
    }

    var lt = {
      inputTooLong: function (args) {
        var overChars = args.input.length - args.maximum;

        var message = 'Pašalinkite ' + overChars + ' simbol';

        message += ending(overChars, 'į', 'ius', 'ių');

        return message;
      },
      inputTooShort: function (args) {
        var remainingChars = args.minimum - args.input.length;

        var message = 'Įrašykite dar ' + remainingChars + ' simbol';

        message += ending(remainingChars, 'į', 'ius', 'ių');

        return message;
      },
      loadingMore: function () {
        return 'Kraunama daugiau rezultatų…';
      },
      maximumSelected: function (args) {
        var message = 'Jūs galite pasirinkti tik ' + args.maximum + ' element';

        message += ending(args.maximum, 'ą', 'us', 'ų');

        return message;
      },
      noResults: function () {
        return 'Atitikmenų nerasta';
      },
      searching: function () {
        return 'Ieškoma…';
      },
      removeAllItems: function () {
        return 'Pašalinti visus elementus';
      }
    };

  return lt;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
