import { Star } from "lucide-react";
import Image from "next/image";

type StudentReviewCardProps = {
  name: string;
  institute: string;
  review: string;
  rating: number;
  image: string;
};

function StduentRevewCard({
  name,
  institute,
  review,
  rating,
  image,
}: StudentReviewCardProps) {
  return (
    <div className="w-full md:w-sm h-fit px-5 my-3  py-3 border rounded-md bg-orange-50 dark:bg-[linear-gradient(rgb(5,0,0)_0%,rgb(25,0,0)_147.2%)] ">
      <div className="flex gap-2 items-center border-b pb-3 ">
        <Image
          src={image}
          alt="profile"
          width={30}
          height={30}
          className="w-auto h-auto bg-amber-200 rounded-full border"
        />
        <div>
          <h1 className="font-semibold">{name}</h1>
          <p className="text-sm text-gray-500">{institute}</p>
        </div>
      </div>
      <div>
        <p className=" text-left pt-3 font-bangla">{review}</p>
        <div className="flex justify-between items-center">
          <div className="flex gap-2 pt-3 pb-1.5 ">
            {[...Array(rating)].map((_, index) => (
              <Star
                key={index}
                size={18}
                fill="currentColor"
                className="text-yellow-400"
              />
            ))}
          </div>
          <p className="font-mono text-sm pt-2.5">{rating} Star</p>
        </div>
      </div>
    </div>
  );
}

export default StduentRevewCard;
