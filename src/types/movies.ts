import { MoodCategory } from './mood';

export interface MovieRecommendation {
  title: string;
  year: number;
  reason: string;
}

export const MOOD_MOVIES: Record<MoodCategory, MovieRecommendation[]> = {
  happy: [
    {
      title: "The Pursuit of Happyness",
      year: 2006,
      reason: "An inspiring story of perseverance and joy in overcoming challenges."
    },
    {
      title: "Little Miss Sunshine",
      year: 2006,
      reason: "A hilarious family road trip that celebrates life's absurdities with heart."
    },
    {
      title: "Amélie",
      year: 2001,
      reason: "A whimsical tale of a young woman spreading happiness in Paris."
    },
    {
      title: "Groundhog Day",
      year: 1993,
      reason: "A comedic journey of self-discovery and finding joy in the everyday."
    },
    {
      title: "Singin' in the Rain",
      year: 1952,
      reason: "A joyful musical celebration of love, dance, and Hollywood dreams."
    }
  ],
  calm: [
    {
      title: "The Secret Life of Walter Mitty",
      year: 2013,
      reason: "A peaceful journey of imagination and inner tranquility."
    },
    {
      title: "Into the Wild",
      year: 2007,
      reason: "A serene exploration of nature and self-reflection."
    },
    {
      title: "The Tree of Life",
      year: 2011,
      reason: "A meditative reflection on life, family, and the universe."
    },
    {
      title: "Wings of Desire",
      year: 1987,
      reason: "A poetic contemplation of human existence and quiet observation."
    },
    {
      title: "My Neighbor Totoro",
      year: 1988,
      reason: "A gentle, magical story that evokes peace and wonder in nature."
    }
  ],
  energetic: [
    {
      title: "Rocky",
      year: 1976,
      reason: "An energizing underdog story of determination and triumph."
    },
    {
      title: "Whiplash",
      year: 2014,
      reason: "A high-energy drama about passion, discipline, and pushing limits."
    },
    {
      title: "The Wolf of Wall Street",
      year: 2013,
      reason: "A fast-paced tale of ambition and relentless drive."
    },
    {
      title: "Mad Max: Fury Road",
      year: 2015,
      reason: "An adrenaline-fueled action spectacle of survival and speed."
    },
    {
      title: "Guardians of the Galaxy",
      year: 2014,
      reason: "A fun, upbeat adventure with high-energy action and humor."
    }
  ],
  sad: [
    {
      title: "The Shawshank Redemption",
      year: 1994,
      reason: "A poignant story of hope and redemption amidst despair."
    },
    {
      title: "Schindler's List",
      year: 1993,
      reason: "A powerful reflection on human suffering and compassion."
    },
    {
      title: "Grave of the Fireflies",
      year: 1988,
      reason: "A heartbreaking yet beautiful tale of loss and innocence."
    },
    {
      title: "Manchester by the Sea",
      year: 2016,
      reason: "A deeply emotional exploration of grief and family bonds."
    },
    {
      title: "The Green Mile",
      year: 1999,
      reason: "A touching story of kindness and miracles in dark times."
    }
  ],
  angry: [
    {
      title: "Fight Club",
      year: 1999,
      reason: "A raw exploration of frustration, identity, and rebellion."
    },
    {
      title: "V for Vendetta",
      year: 2005,
      reason: "A powerful story of anger against oppression and revolution."
    },
    {
      title: "The Dark Knight",
      year: 2008,
      reason: "An intense tale of moral dilemmas and righteous fury."
    },
    {
      title: "Taxi Driver",
      year: 1976,
      reason: "A gritty portrayal of urban rage and personal justice."
    },
    {
      title: "American History X",
      year: 1998,
      reason: "A compelling examination of hate, redemption, and societal anger."
    }
  ],
  thoughtful: [
    {
      title: "Inception",
      year: 2010,
      reason: "A mind-bending exploration of dreams, reality, and consciousness."
    },
    {
      title: "The Matrix",
      year: 1999,
      reason: "A philosophical journey questioning reality and human existence."
    },
    {
      title: "Interstellar",
      year: 2014,
      reason: "A profound meditation on time, space, and human connection."
    },
    {
      title: "2001: A Space Odyssey",
      year: 1968,
      reason: "A contemplative voyage into the mysteries of evolution and intelligence."
    },
    {
      title: "Blade Runner 2049",
      year: 2017,
      reason: "A deep reflection on humanity, identity, and the future."
    }
  ]
};
