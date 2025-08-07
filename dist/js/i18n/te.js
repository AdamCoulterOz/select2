/*! Select2 4.1.0-rc.0 | https://github.com/select2/select2/blob/master/LICENSE.md */(function () {
  // Restore the Select2 AMD loader so it can be used
  // Needed mostly in the language files, where the loader is not inserted
  if (jQuery && jQuery.fn && jQuery.fn.select2 && jQuery.fn.select2.amd) {
    var S2 = jQuery.fn.select2.amd;
  }

(function (global, factory) {
    typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
    typeof define === 'function' && define.amd ? define(factory) :
    (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Select2I18nte = factory());
})(this, (function () { 'use strict';

    // Telugu
        var te = {
            errorLoading: function() {
                return 'ఫలితాలు చూపించలేకపోతున్నాము';
            },
            inputTooLong: function(args) {
                var overChars = args.input.length - args.maximum;
                var message = overChars;

                if (overChars != 1) {
                    message = message + ' అక్షరాలు తొలిగించండి';
                } else {
                    message = message + ' అక్షరం తొలిగించండి';
                }

                return message;
            },
            inputTooShort: function(args) {
                var remainingChars = args.minimum - args.input.length;

                var message = remainingChars + ' లేక మరిన్ని అక్షరాలను జోడించండి';

                return message;
            },
            loadingMore: function() {
                return 'మరిన్ని ఫలితాలు…';
            },
            maximumSelected: function(args) {
                var message = 'మీరు ' + args.maximum;

                if (args.maximum != 1) {
                    message += ' అంశాల్ని మాత్రమే ఎంచుకోగలరు';
                } else {
                    message += ' అంశాన్ని మాత్రమే ఎంచుకోగలరు';
                }

                return message;
            },
            noResults: function() {
                return 'ఫలితాలు లేవు';
            },
            searching: function() {
                return 'శోధిస్తున్నాము…';
            },
            removeAllItems: function() {
                return 'అన్ని అంశాల్ని తొలిగించండి';
            },
            removeItem: function() {
                return 'తొలిగించు';
            }
        };

    return te;

}));
  // Return the AMD loader configuration so it can be used outside of this file
  return {
    define: S2.define,
    require: S2.require
  };
}());
