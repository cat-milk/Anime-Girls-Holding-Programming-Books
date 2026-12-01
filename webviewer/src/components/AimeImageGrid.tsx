import React, { useContext, useState } from 'react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';

import AnimeImage from './AnimeImage';
import { ImagesContext } from './Layout';

const AnimeImageGrid: React.FC = () => {
  const images = useContext(ImagesContext);

  const [isOpen, setIsOpen] = useState(false);
  const [photoIndex, setPhotoIndex] = useState(0);
  return (
    <>
      <div className="cursor-pointer grid grid-flow-row-dense auto-rows-min gap-4 grid-cols-1 lg:grid-cols-2 xl:grid-cols-2">
        {images &&
          images.edges.map(({ node }, index) => (
            <AnimeImage
              image={node}
              key={node.id}
              onClick={() => {
                setPhotoIndex(index);
                setIsOpen(true);
              }}
            />
          ))}
      </div>

      {isOpen && images && images.edges.length > 0 && (
        <Lightbox
          open={isOpen}
          close={() => setIsOpen(false)}
          index={photoIndex}
          slides={images.edges.map(({ node }) => ({
            src: node.childImageSharp?.original.src ?? node.publicURL,
          }))}
          on={{
            view: ({ index }) => setPhotoIndex(index),
          }}
        />
      )}
    </>
  );
};

export default AnimeImageGrid;
