import Header from "@/components/header/header";

document.body.append(
  new Header().addSoundButton("theme").addSoundButton("sound").getElement()
);
