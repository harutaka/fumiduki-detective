import type { StaticImageData } from "next/image";
import type { CSSProperties } from "react";

type CoverImageProps = {
  src: StaticImageData;
};
const CoverImage = ({ src }: CoverImageProps) => {
  // basePath を反映した画像URLを CSS 変数経由で背景に指定する
  const style = { "--cover-image": `url(${src.src})` } as CSSProperties;
  return (
    <div
      className="md:my-16 md:mx-[calc(51%-50vw)] md:min-h-[300px] md:bg-fixed md:bg-(image:--cover-image) bg-white bg-cover opacity-50"
      style={style}
    ></div>
  );
};

export default CoverImage;
