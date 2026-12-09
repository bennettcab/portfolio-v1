import Image from "next/image";
import ThumbnailImage from "/public/images/projects/challenge-claim/claim-thumbnail.png";

export default function ChallengeClaimDetailsThumbnail() {
  return <Image src={ThumbnailImage} alt="Ignite claim program thumbnail" />;
}
