import Image from "next/image";
import ThumbnailImage from "/public/images/projects/portfolio-v1/thumbnail.png";

export default function PortfolioV1Thumbnail() {
  return (
    <Image
      src={ThumbnailImage}
      alt="Chad Bennett icon with developer brackets forming my initials"
    />
  );
}
