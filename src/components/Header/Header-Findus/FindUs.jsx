import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Instagram, Play } from 'lucide-react';
import './FindUs.css';

const InstagramGallery = () => {
  const [selectedPost, setSelectedPost] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const posts = [
    {
      id: 1,
      type: 'image',
      media: 'https://a1.mzstatic.com/r40/Music114/v4/79/3a/1d/793a1da7-1038-4b9a-3a74-1a17238ee25a/00602557046137.rgb.jpg',
      title: 'E mo tion',
      description: 'When Music Meets 80s Synthpop',
      date: 'June 24, 2015',
      likes: 2015,
      caption: 'Emotion (stylized as E•MO•TION) is the third studio album by Canadian singer and songwriter Carly Rae Jepsen. It was released on June 24, 2015 in Japan. Looking to transition from the bubblegum pop-oriented nature of her second studio album, Kiss (2012), Jepsen found inspiration in 1980s music and alternative styles. She enlisted a team of mainstream and indie collaborators, including Sia, Mattman & Robin, Dev Hynes, Ariel Rechtshaid, Rostam Batmanglij, Greg Kurstin, and Peter Svensson of the Cardigans, culminating in a largely synth-pop-centric effort. #carly #rae #jepsen #emotion #synthpop #80s #pop #music'
    },
    {
      id: 2,
      type: 'video',
      media: 'https://mvod.itunes.apple.com/itunes-assets/HLSMusic116/v4/79/5a/18/795a185d-8713-5ba6-9fcd-25df17769c2f/P637795736_Anull_video_gr290_sdr_1080x1080-.mp4',
      title: 'Massive Release',
      description: 'The Pop Princess Taylor Swift on the making of 1989',
      date: 'October 27, 2014',
      likes: 1989,
      caption: '1989 is the fifth studio album by the American singer-songwriter Taylor Swift. It was released on October 27, 2014, through Big Machine Records. Titled after Swift"s birth year as a symbolic rebirth, the album recalibrated her artistic identity from country music to pop. #taylor #swift #1989 #pop'
    },
    {
      id: 3,
      type: 'image',
      media: 'https://a1.mzstatic.com/r40/Music221/v4/8a/bf/fa/8abffa7f-260c-7615-2c6f-ac46ad13082d/25UM1IM19577.rgb.jpg',
      title: 'The Life of a Showgirl',
      description: 'The Life of a Showgirl is the upcoming twelfth studio album by the American singer-songwriter Taylor Swift. It releases on October 3, 2025, through Republic Records. Swift conceived the album during the European leg of the Eras Tour in 2024. She wrote and produced it with Max Martin and Shellback in Sweden, marking her first collaboration with the duo since Reputation (2017). #taylor #swift #showgirl #pop #music #TS12 ',
      date: 'October 3, 2025',
      likes: 130.000,
      caption: 'The Life of a Showgirl is out now! Dive into the world of glamour and music with my latest album. Available everywhere! ✨🎤 #newmusic #showgirl'
    },
    {
      id: 4,
      type: 'video',
      media: 'https://mvod.itunes.apple.com/itunes-assets/HLSMusic126/v4/e2/8e/6f/e28e6f69-717f-fa5e-1ee4-a4b3ff0ff3ba/P359476169_Anull_video_gr290_sdr_1080x1080-.mp4',
      title: 'After Hours',
      description: 'After Hours is the fourth studio album by the Canadian singer-songwriter the Weeknd. It was released on March 20, 2020, by XO and Republic Records. The standard edition of the album contains no guest appearances, but the deluxe edition features Ariana Grande and the remixes edition features Chromatics and Lil Uzi Vert. Production was primarily handled by the Weeknd alongside a variety of producers, including DaHeala, Illangelo, Max Martin, Metro Boomin, and OPN, most of whom the Weeknd had worked with previously.',
      date: 'March 20, 2020',
      likes: 4521,
      caption: 'Experience the electrifying live performance of "Blinding Lights" from The Weeknd\'s After Hours album! 🎤✨ #TheWeeknd #AfterHours #LivePerformance'
    },
    {
      id: 5,
      type: 'image',
      media: 'https://m.media-amazon.com/images/I/71B8Nn+-72L.jpg',
      title: 'Espresso GIRL!!!',
      description: "Sabrina Carpenter's new album!!!",
      date: 'July 11',
      likes: 3245,
      caption: "Espresso is out now! Get your exclusive vinyl copy today! #sabrinacarpenter #vinyl #newalbum #espressogirl #Espresso ",
      featured: true
    },
    {
      id: 6,
      type: 'video',
      media: 'https://mvod.itunes.apple.com/itunes-assets/HLSMusic211/v4/68/90/b6/6890b602-b802-d183-e124-1ab8661f2e60/P857268495_Anull_video_gr290_sdr_1080x1080-.mp4',
      poster: 'https://a1.mzstatic.com/r40/Music124/v4/bd/dd/54/bddd543b-4e0f-007b-1398-5fef90b963c3/20UM1IM14847.rgb.jpg',
      title: 'Vinyl Spinning',
      description: 'Satisfying vinyl record spinning',
      date: 'July 10',
      likes: 987,
      caption: 'There\'s something magical about watching vinyl spin 🎧 #vinyl #satisfying'
    },
    {
      id: 7,
      type: 'image',
      media: 'https://store.billieeilish.com/cdn/shop/files/billieexclvinyl.png?v=1715104234',
      title: 'HMHAS',
      description: 'Billie Eilish"s new album!!!',
      date: 'May 19',
      likes: 4567,
      caption: 'Hit Me Hard And Soft is out now! Get your exclusive vinyl copy today! #billieeilish #vinyl #newalbum #hmhas'
    },
    {
      id: 8,
      type: 'image',
      media: 'https://a1.mzstatic.com/r40/Music221/v4/0e/c1/57/0ec1575f-5153-ac4b-d578-c5fa3a90bfe1/5021732511676.jpg',
      title: 'Dua Lipa on LIVE!',
      description: 'Dua Lipa performing live on stage',
      date: 'July 8',
      likes: 1123,
      caption: 'Live and loving it! 🎤 #dualipa #liveperformance'
    },
    {
      id: 9,
      type: 'image',
      media: 'https://a1.mzstatic.com/r40/Music211/v4/a5/c1/9c/a5c19c62-d641-93b4-2800-e74778569f5f/093624852483.jpg',
      title: 'Benson Boone',
      description: 'Colorful vibes with Benson Boone',
      date: 'July 7',
      likes: 1876,
      caption: 'Feeling colorful with Benson Boone! 🌈 #bensonboone #colorful'
    },
    {
      id: 10,
      type: 'image',
      media: 'https://m.media-amazon.com/images/I/71gpG4gAJ7L.jpg',
      title: 'Olivia Rodrigo',
      description: 'GUTS - The new album by Olivia Rodrigo',
      date: 'July 6',
      likes: 2134,
      caption: 'GUTS is out now! Dive into the new album by Olivia Rodrigo 🎶 #oliviarodrigo #guts #newalbum'
    },
    {
      id: 11,
      type: 'video',
      media: 'https://mvod.itunes.apple.com/itunes-assets/HLSVideo221/v4/ad/3b/2d/ad3b2d0f-49c1-6d55-b5aa-40508b6812fb/P1017215880_Anull_video_gr290_sdr_1080x1080-.mp4',
      title: 'MAYHEM',
      description: 'Lady Gaga"s new single MAYHEM',
      date: 'July 5',
      likes: 1654,
      caption: 'MAYHEM is out now! Listen to Lady Gaga"s latest single 🎵 #ladygaga #mayhem #newsingle'
    },
    {
      id: 12,
      type: 'image',
      media: 'https://i.scdn.co/image/ab67616d000082c1d29a003b6e8d4c1c47bd4da4',
      title: 'Ed Sheeran - AZIZAM',
      description: 'Ed Sheeran"s new single AZIZAM',
      date: 'July 4',
      likes: 1432,
      caption: 'AZIZAM is out now! Listen to Ed Sheeran"s latest single 🎵 #edsheeran #azizam #newsingle'
    }
  ];

  const openModal = (post, index) => {
    setSelectedPost(post);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedPost(null);
  };

  const nextPost = () => {
    const nextIndex = (currentIndex + 1) % posts.length;
    setCurrentIndex(nextIndex);
    setSelectedPost(posts[nextIndex]);
  };

  const prevPost = () => {
    const prevIndex = (currentIndex - 1 + posts.length) % posts.length;
    setCurrentIndex(prevIndex);
    setSelectedPost(posts[prevIndex]);
  };

  return (
    <div className="instagram-gallery">
      <div className="gallery-header">
        <h2>Find us on Instagram</h2>
      </div>

      <div className="gallery-grid">
        {posts.map((post, index) => (
          <div
            key={post.id}
            className="gallery-item"
            onClick={() => openModal(post, index)}
          >
            {post.type === 'video' ? (
              <video
                autoPlay
                loop
                muted
                playsInline
                className="gallery-video"
              >
                <source src={post.media} type="video/mp4" />
              </video>
            ) : (
              <img src={post.media} alt={post.title} />
            )}
            <div className="gallery-overlay">
              <Instagram className="instagram-icon" />
            </div>
          </div>
        ))}
      </div>

      {selectedPost && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              <X />
            </button>

            <button className="modal-nav modal-prev" onClick={prevPost}>
              <ChevronLeft />
            </button>

            <button className="modal-nav modal-next" onClick={nextPost}>
              <ChevronRight />
            </button>

            <div className="modal-body">
              <div className="modal-media-section">
                {selectedPost.type === 'video' ? (
                  <video
                    controls
                    autoPlay
                    loop
                    muted
                    poster={selectedPost.poster}
                    className="modal-video"
                  >
                    <source src={selectedPost.media} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                ) : (
                  <img src={selectedPost.media} alt={selectedPost.title} />
                )}
              </div>

              <div className="modal-info-section">
                <div className="modal-header">
                  <Instagram className="modal-instagram-icon" />
                  <span className="modal-username">musiconvinyl</span>
                </div>

                <div className="modal-content-body">
                  <div className="modal-description">
                    <p>{selectedPost.description}</p>
                  </div>

                  <div className="modal-caption">
                    <p><strong>musiconvinyl</strong> {selectedPost.caption}</p>
                  </div>
                </div>

                <div className="modal-footer">
                  <div className="modal-stats">
                    <span>{selectedPost.likes.toLocaleString()} likes</span>
                  </div>
                  <div className="modal-date">
                    <span>{selectedPost.date} • View on Instagram</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstagramGallery;