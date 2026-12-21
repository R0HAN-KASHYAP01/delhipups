import { GraduationCap, Bed, Footprints } from "lucide-react";

// Edit the text here to match what you really offer.
// Both the homepage section and the /services page read from this list.
export const services = [
  {
    id: "training",
    title: "Pet Training",
    icon: GraduationCap,
    tagline: "Good manners, built with kindness",
    description:
      "Friendly, reward-based training that helps your dog or cat feel confident and behave well at home and outside.",
    points: [
      "Basic obedience: sit, stay, come and loose-lead walking",
      "House-training and crate or litter routines",
      "Help with barking, jumping, chewing and other habits",
      "Puppy and kitten socialisation",
    ],
  },
  {
    id: "boarding",
    title: "Pet Boarding",
    icon: Bed,
    tagline: "A safe, comfortable stay while you are away",
    description:
      "A caring place for your pet when you travel, with regular meals, play, rest and plenty of attention.",
    points: [
      "Comfortable, clean space for rest and sleep",
      "Meals and medicine given as you instruct",
      "Daily play, walks and cuddle time",
      "Updates and photos while you are away",
    ],
  },
  {
    id: "walking",
    title: "Dog Walking",
    icon: Footprints,
    tagline: "Fresh air and exercise, even on busy days",
    description:
      "Regular walks that keep your dog active, happy and well-behaved, whatever your schedule looks like.",
    points: [
      "Daily or occasional walks to suit your routine",
      "Exercise matched to your dog's age and energy",
      "Safe handling on lead, with fresh water after",
      "Simple message after each walk",
    ],
  },
];