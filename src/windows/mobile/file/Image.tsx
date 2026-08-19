import MobileWindowWrapper from "#hoc/MobileWindowWrapper";
import MobileWindowHeader from "#components/mobile/WindowHeader";
import useWindowStore from "#store/window";

const MobileImageContent = () => {
  const {
    windows: {
      imgfile: { data },
    },
  } = useWindowStore();

  if (!data || data.fileType !== "img") return null;

  const { name, imageUrl } = data;

  return (
    <>
      <MobileWindowHeader windowKey="imgfile" title="Preview" />

      <div className="preview">
        <img src={imageUrl} alt={name} />
      </div>
    </>
  );
};

const MobileImage = MobileWindowWrapper(MobileImageContent, "imgfile");

export default MobileImage;
