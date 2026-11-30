const albums = {
  "orange": {
    "post": "DGq6R_OtIHp",
    "date": "01.03.2025",
    "en": {
      "title": "Orange Egypt",
      "text": "A café window, a putting green and a kitchen table. Follow the cast from set to set and see the crew at work between takes."
    },
    "ar": {
      "title": "أورنج مصر",
      "text": "من واجهة كافيه لملعب جولف ومطبخ، بنمشي مع الممثلين من مكان للتاني وبنشوف فريق التصوير بين اللقطات."
    }
  },
  "molto": {
    "post": "DO18TtMDKfr",
    "date": "20.09.2025",
    "en": {
      "title": "Molto Mini King",
      "text": "Gold crowns and armour meet folding chairs and studio lights in this backstage series from the Molto Mini King shoot."
    },
    "ar": {
      "title": "مولتو ميني كينج",
      "text": "تيجان ودروع قدام الكاميرا، وكراسي ومعدات إضاءة وراها. صور من كواليس تصوير إعلان مولتو ميني كينج."
    }
  },
  "tram": {
    "post": "C90cGYuRdW6",
    "date": "24.07.2024",
    "en": {
      "title": "On the tram",
      "text": "Three portraits inside a tram carriage. The overhead straps and door rails frame the pair as the camera moves closer."
    },
    "ar": {
      "title": "في الترام",
      "text": "تلات صور جوّه عربة ترام. حلقات الإيد وقوائم الباب بتأطّر الشخصيتين مع اقتراب الكاميرا منهم."
    }
  }
};
const photographs = [
  {
    "album": "orange",
    "frame": 1,
    "slug": "orange-01",
    "en": "Window reflections",
    "ar": "انعكاس الزجاج"
  },
  {
    "album": "orange",
    "frame": 2,
    "slug": "orange-02",
    "en": "Along the garden path",
    "ar": "على ممر الجنينة"
  },
  {
    "album": "orange",
    "frame": 3,
    "slug": "orange-03",
    "en": "A café selfie",
    "ar": "سيلفي في الكافيه"
  },
  {
    "album": "orange",
    "frame": 4,
    "slug": "orange-04",
    "en": "Two on the green",
    "ar": "اتنين على ملعب الجولف"
  },
  {
    "album": "orange",
    "frame": 5,
    "slug": "orange-05",
    "en": "The window table",
    "ar": "ترابيزة جنب الشباك"
  },
  {
    "album": "orange",
    "frame": 6,
    "slug": "orange-06",
    "en": "By the wardrobe rail",
    "ar": "جنب ستاند الهدوم"
  },
  {
    "album": "orange",
    "frame": 7,
    "slug": "orange-07",
    "en": "In the mirror",
    "ar": "قدام المراية"
  },
  {
    "album": "orange",
    "frame": 8,
    "slug": "orange-08",
    "en": "Around the kitchen island",
    "ar": "حول ترابيزة المطبخ"
  },
  {
    "album": "orange",
    "frame": 9,
    "slug": "orange-09",
    "en": "Lining up the putt",
    "ar": "قبل ضربة الجولف"
  },
  {
    "album": "orange",
    "frame": 10,
    "slug": "orange-10",
    "en": "A laugh on the sofa",
    "ar": "ضحكة على الكنبة"
  },
  {
    "album": "orange",
    "frame": 11,
    "slug": "orange-11",
    "en": "Gathering for a selfie",
    "ar": "متجمعين عشان سيلفي"
  },
  {
    "album": "orange",
    "frame": 12,
    "slug": "orange-12",
    "en": "In the doorway",
    "ar": "عند المدخل"
  },
  {
    "album": "orange",
    "frame": 13,
    "slug": "orange-13",
    "en": "Under the lighting rig",
    "ar": "تحت إضاءة التصوير"
  },
  {
    "album": "molto",
    "frame": 1,
    "slug": "molto-01",
    "en": "Crowns and a pocket fan",
    "ar": "تاج ومروحة صغيرة"
  },
  {
    "album": "molto",
    "frame": 2,
    "slug": "molto-02",
    "en": "Under the columns",
    "ar": "بين الأعمدة"
  },
  {
    "album": "molto",
    "frame": 3,
    "slug": "molto-03",
    "en": "Watching from the table",
    "ar": "متابعة من على الترابيزة"
  },
  {
    "album": "molto",
    "frame": 4,
    "slug": "molto-04",
    "en": "Setting the crown",
    "ar": "تظبيط التاج"
  },
  {
    "album": "molto",
    "frame": 5,
    "slug": "molto-05",
    "en": "Armour under the lights",
    "ar": "درع تحت الكشافات"
  },
  {
    "album": "molto",
    "frame": 6,
    "slug": "molto-06",
    "en": "The monitor in monochrome",
    "ar": "قدام الشاشة بالأبيض والأسود"
  },
  {
    "album": "molto",
    "frame": 7,
    "slug": "molto-07",
    "en": "A break in armour",
    "ar": "استراحة بالدرع"
  },
  {
    "album": "molto",
    "frame": 8,
    "slug": "molto-08",
    "en": "Mini King in hand",
    "ar": "ميني كينج في الإيد"
  },
  {
    "album": "molto",
    "frame": 9,
    "slug": "molto-09",
    "en": "Beside the product stacks",
    "ar": "جنب رصّة العلب"
  },
  {
    "album": "molto",
    "frame": 10,
    "slug": "molto-10",
    "en": "Coffee in the trailer",
    "ar": "قهوة في كرفان التصوير"
  },
  {
    "album": "tram",
    "frame": 1,
    "slug": "tram-01",
    "en": "Under the hand straps",
    "ar": "تحت حلقات الترام"
  },
  {
    "album": "tram",
    "frame": 2,
    "slug": "tram-02",
    "en": "Down the aisle",
    "ar": "في ممر العربة"
  },
  {
    "album": "tram",
    "frame": 3,
    "slug": "tram-03",
    "en": "At the carriage door",
    "ar": "عند باب الترام"
  }
];
