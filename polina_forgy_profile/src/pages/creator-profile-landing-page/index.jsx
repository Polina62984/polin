import React from 'react';
import ProfileHeader from './components/ProfileHeader';
import BioSection from './components/BioSection';
import SubscriptionCTA from './components/SubscriptionCTA';
import LockedGallery from './components/LockedGallery';
import SocialProof from './components/SocialProof';
import { getDynamicFollowerCount } from '../../utils/followerCounter';

const CreatorProfileLandingPage = () => {
  // Mock data for the creator profile with dynamic follower count
  const creatorData = {
    profileImage: "https://i.postimg.cc/3JtC170r/pertpenny-1723996144-3437451261714397557-68192090974.jpg",
    username: "polina_forgy",
    followerCount: getDynamicFollowerCount(45600, 100),
    bio: "Sensual vibes only 💋 Subscribe to unlock my hottest content 💎",
    isVerified: true,
    instagramLink: "https://instagram.com/polina_forgy"
  };

  // Updated gallery images with the provided URLs
  const galleryImages = [
    {
      id: 1,
      src: "https://i.postimg.cc/3JtC170r/pertpenny-1723996144-3437451261714397557-68192090974.jpg",
      alt: "Exclusive content 1",
      type: "photo",
      isLocked: true
    },
    {
      id: 2,
      src: "https://i.postimg.cc/1RHpRPH0/pertpenny-1723996144-3437451261731273548-68192090974.jpg",
      alt: "Exclusive content 2",
      type: "photo",
      isLocked: true
    },
    {
      id: 3,
      src: "https://i.postimg.cc/K8KL5TyQ/pertpenny-1724068237-3438056021303881196-68192090974.jpg",
      alt: "Exclusive content 3",
      type: "photo",
      isLocked: true
    },
    {
      id: 4,
      src: "https://i.postimg.cc/rFZxWJ7K/pertpenny-1724085634-3438201962245769698-68192090974.jpg",
      alt: "Exclusive content 4",
      type: "photo",
      isLocked: true
    },
    {
      id: 5,
      src: "https://i.postimg.cc/qv9KD7Jr/pertpenny-1724155373-3438786973869158375-68192090974.jpg",
      alt: "Exclusive content 5",
      type: "photo",
      isLocked: true
    },
    {
      id: 6,
      src: "https://i.postimg.cc/QM1T2rCT/pertpenny-1724238364-3439483148305870922-68192090974.jpg",
      alt: "Exclusive content 6",
      type: "photo",
      isLocked: true
    },
    {
      id: 7,
      src: "https://i.postimg.cc/sxDGGQcY/pertpenny-1724252114-3439598493335230375-68192090974.jpg",
      alt: "Exclusive content 7",
      type: "photo",
      isLocked: true
    },
    {
      id: 8,
      src: "https://i.postimg.cc/hvfPq9s5/pertpenny-1724323668-3440198733142641225-68192090974.jpg",
      alt: "Exclusive content 8",
      type: "photo",
      isLocked: true
    },
    {
      id: 9,
      src: "https://i.postimg.cc/Zn7B8b71/pertpenny-1724344411-3440372740596881543-68192090974.jpg",
      alt: "Exclusive content 9",
      type: "photo",
      isLocked: true
    },
    {
      id: 10,
      src: "https://i.postimg.cc/SK6nZ71L/pertpenny-1724410067-3440923502766833752-68192090974.jpg",
      alt: "Exclusive content 10",
      type: "photo",
      isLocked: true
    },
    {
      id: 11,
      src: "https://i.postimg.cc/gJMk5MVh/pertpenny-1724430043-3441091071200985110-68192090974.jpg",
      alt: "Exclusive content 11",
      type: "photo",
      isLocked: true
    },
    {
      id: 12,
      src: "https://i.postimg.cc/ryPwNPFX/pertpenny-1724506685-3441733992581669890-68192090974.jpg",
      alt: "Exclusive content 12",
      type: "photo",
      isLocked: true
    },
    {
      id: 13,
      src: "https://i.postimg.cc/66nBC5SR/pertpenny-1724517784-3441827093958457327-68192090974.jpg",
      alt: "Exclusive content 13",
      type: "photo",
      isLocked: true
    },
    {
      id: 14,
      src: "https://i.postimg.cc/J48MxCVF/pertpenny-1724585393-3442394237259793326-68192090974.jpg",
      alt: "Exclusive content 14",
      type: "photo",
      isLocked: true
    },
    {
      id: 15,
      src: "https://i.postimg.cc/W1bjRm46/pertpenny-1724605033-3442558992800722114-68192090974.jpg",
      alt: "Exclusive content 15",
      type: "photo",
      isLocked: true
    },
    {
      id: 16,
      src: "https://i.postimg.cc/TYcGHNT3/pertpenny-1724676339-3443157147166659978-68192090974.jpg",
      alt: "Exclusive content 16",
      type: "photo",
      isLocked: true
    },
    {
      id: 17,
      src: "https://i.postimg.cc/prHbsz7j/pertpenny-1724693479-3443300931732876151-68192090974.jpg",
      alt: "Exclusive content 17",
      type: "photo",
      isLocked: true
    },
    {
      id: 18,
      src: "https://i.postimg.cc/nLNtQ6G0/pertpenny-1724757934-3443841622816945469-68192090974.jpg",
      alt: "Exclusive content 18",
      type: "photo",
      isLocked: true
    },
    {
      id: 19,
      src: "https://i.postimg.cc/wB1pM6L1/pertpenny-1724776640-3443998535974200685-68192090974.jpg",
      alt: "Exclusive content 19",
      type: "photo",
      isLocked: true
    },
    {
      id: 20,
      src: "https://i.postimg.cc/D0PVHmkM/pertpenny-1724847948-3444596713920403365-68192090974.jpg",
      alt: "Exclusive content 20",
      type: "photo",
      isLocked: true
    },
    {
      id: 21,
      src: "https://i.postimg.cc/kXw3yVyV/pertpenny-1724861193-3444707814515655467-68192090974.jpg",
      alt: "Exclusive content 21",
      type: "photo",
      isLocked: true
    },
    {
      id: 22,
      src: "https://i.postimg.cc/4xdC2J8W/pertpenny-1724934790-3445325192358025773-68192090974.jpg",
      alt: "Exclusive content 22",
      type: "photo",
      isLocked: true
    },
    {
      id: 23,
      src: "https://i.postimg.cc/nhwy66gp/pertpenny-1724947888-3445435068199588574-68192090974.jpg",
      alt: "Exclusive content 23",
      type: "photo",
      isLocked: true
    },
    {
      id: 24,
      src: "https://i.postimg.cc/R06k9gxf/pertpenny-1725015893-3446005533498551914-68192090974.jpg",
      alt: "Exclusive content 24",
      type: "photo",
      isLocked: true
    },
    {
      id: 25,
      src: "https://i.postimg.cc/FKLBw10V/pertpenny-1725043084-3446233633205751463-68192090974.jpg",
      alt: "Exclusive content 25",
      type: "photo",
      isLocked: true
    },
    {
      id: 26,
      src: "https://i.postimg.cc/MpcPjX3J/pertpenny-1725105411-3446756466033435438-68192090974.jpg",
      alt: "Exclusive content 26",
      type: "photo",
      isLocked: true
    },
    {
      id: 27,
      src: "https://i.postimg.cc/05fHTTKF/pertpenny-1725131283-3446973500923368971-68192090974.jpg",
      alt: "Exclusive content 27",
      type: "photo",
      isLocked: true
    },
    {
      id: 28,
      src: "https://i.postimg.cc/9FQNCLGM/pertpenny-1725198354-3447536127470696513-68192090974.jpg",
      alt: "Exclusive content 28",
      type: "photo",
      isLocked: true
    },
    {
      id: 29,
      src: "https://i.postimg.cc/J0ncVd9C/pertpenny-1725207402-3447612026253605118-68192090974.jpg",
      alt: "Exclusive content 29",
      type: "photo",
      isLocked: true
    },
    {
      id: 30,
      src: "https://i.postimg.cc/tT9NDgkT/pertpenny-1725278372-3448207373933967761-68192090974.jpg",
      alt: "Exclusive content 30",
      type: "photo",
      isLocked: true
    },
    {
      id: 31,
      src: "https://i.postimg.cc/sxNPV4rQ/pertpenny-1725278373-3448207374084914819-68192090974.jpg",
      alt: "Exclusive content 31",
      type: "photo",
      isLocked: true
    },
    {
      id: 32,
      src: "https://i.postimg.cc/NMb7nwCx/pertpenny-1725278373-3448207374093264224-68192090974.jpg",
      alt: "Exclusive content 32",
      type: "photo",
      isLocked: true
    },
    {
      id: 33,
      src: "https://i.postimg.cc/Kz9BND4q/pertpenny-1725298896-3448379534938084349-68192090974.jpg",
      alt: "Exclusive content 33",
      type: "photo",
      isLocked: true
    },
    {
      id: 34,
      src: "https://i.postimg.cc/zvVWPHgJ/pertpenny-1725363027-3448917509145010040-68192090974.jpg",
      alt: "Exclusive content 34",
      type: "photo",
      isLocked: true
    },
    {
      id: 35,
      src: "https://i.postimg.cc/PJ9ZGfW1/pertpenny-1725387180-3449120117088767167-68192090974.jpg",
      alt: "Exclusive content 35",
      type: "photo",
      isLocked: true
    },
    {
      id: 36,
      src: "https://i.postimg.cc/LsD193k9/pertpenny-1725454076-3449681282785050803-68192090974.jpg",
      alt: "Exclusive content 36",
      type: "photo",
      isLocked: true
    },
    {
      id: 37,
      src: "https://i.postimg.cc/50kQv9kD/pertpenny-1725478517-3449886305230199358-68192090974.jpg",
      alt: "Exclusive content 37",
      type: "photo",
      isLocked: true
    },
    {
      id: 38,
      src: "https://i.postimg.cc/FF8JHRSL/pertpenny-1725542873-3450426166630331888-68192090974.jpg",
      alt: "Exclusive content 38",
      type: "photo",
      isLocked: true
    },
    {
      id: 39,
      src: "https://i.postimg.cc/TYb5L6jH/pertpenny-1725623305-3451100875566920378-68192090974.jpg",
      alt: "Exclusive content 39",
      type: "photo",
      isLocked: true
    },
    {
      id: 40,
      src: "https://i.postimg.cc/xC7q8xX2/pertpenny-1725709510-3451824020015965612-68192090974.jpg",
      alt: "Exclusive content 40",
      type: "photo",
      isLocked: true
    },
    {
      id: 41,
      src: "https://i.postimg.cc/RFqNM5Vd/pertpenny-1725794420-3452536297123767615-68192090974.jpg",
      alt: "Exclusive content 41",
      type: "photo",
      isLocked: true
    },
    {
      id: 42,
      src: "https://i.postimg.cc/qBS1nySB/pertpenny-1725820131-3452751972865960409-68192090974.jpg",
      alt: "Exclusive content 42",
      type: "photo",
      isLocked: true
    },
    {
      id: 43,
      src: "https://i.postimg.cc/3xC1P6RW/pertpenny-1725886805-3453311272340427312-68192090974.jpg",
      alt: "Exclusive content 43",
      type: "photo",
      isLocked: true
    },
    {
      id: 44,
      src: "https://i.postimg.cc/zDsk35HV/pertpenny-1725904787-3453462119158527575-68192090974.jpg",
      alt: "Exclusive content 44",
      type: "photo",
      isLocked: true
    },
    {
      id: 45,
      src: "https://i.postimg.cc/G3xpTxHG/pertpenny-1725967961-3453992063252895777-68192090974.jpg",
      alt: "Exclusive content 45",
      type: "photo",
      isLocked: true
    },
    {
      id: 46,
      src: "https://i.postimg.cc/x8nTFcFX/pertpenny-1725986046-3454143770708299339-68192090974.jpg",
      alt: "Exclusive content 46",
      type: "photo",
      isLocked: true
    },
    {
      id: 47,
      src: "https://i.postimg.cc/MKtXNmwq/pertpenny-1725986046-3454143770976699889-68192090974.jpg",
      alt: "Exclusive content 47",
      type: "photo",
      isLocked: true
    },
    {
      id: 48,
      src: "https://i.postimg.cc/VkdsTy4W/pertpenny-1726054659-3454719339208463703-68192090974.jpg",
      alt: "Exclusive content 48",
      type: "photo",
      isLocked: true
    },
    {
      id: 49,
      src: "https://i.postimg.cc/90mCYsrT/pertpenny-1726069300-3454842150594062650-68192090974.jpg",
      alt: "Exclusive content 49",
      type: "photo",
      isLocked: true
    }
  ];

  const handleSubscribe = () => {
    // Redirect to Gumroad payment link
    window.open('https://abdelwave240.gumroad.com/l/otvxuo', '_blank');
  };

  const handleImageClick = (image, index) => {
    // Mock image click handler
    console.log("Image clicked:", image, index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/20 to-background relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      <div className="absolute top-20 left-4 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-40 right-4 w-40 h-40 bg-gradient-to-l from-accent/15 to-primary/15 rounded-full blur-3xl animate-pulse delay-1000" />
      
      {/* Content wrapper with enhanced spacing */}
      <div className="relative z-10">
        {/* Enhanced Profile Header */}
        <ProfileHeader
          profileImage={creatorData?.profileImage}
          username={creatorData?.username}
          followerCount={creatorData?.followerCount}
          isVerified={creatorData?.isVerified}
          instagramLink={creatorData?.instagramLink}
        />
        
        {/* Enhanced Bio Section */}
        <BioSection bio={creatorData?.bio} />
        
        {/* Primary Subscription CTA with enhanced styling */}
        <SubscriptionCTA
          price="$9.99"
          period="month"
          onSubscribe={handleSubscribe}
          isPrimary={true}
        />
        
        {/* Enhanced Locked Gallery */}
        <LockedGallery
          images={galleryImages}
          onImageClick={handleImageClick}
          onSubscribeClick={handleSubscribe}
        />
        
        {/* Enhanced Social Proof */}
        <SocialProof
          ranking="Top 1%"
          message="Join the exclusive club"
        />
        
        {/* Secondary Subscription CTA */}
        <SubscriptionCTA
          price="$9.99"
          period="month"
          onSubscribe={handleSubscribe}
          className="border-t border-border/50"
          isPrimary={false}
        />
      </div>
    </div>
  );
};

export default CreatorProfileLandingPage;