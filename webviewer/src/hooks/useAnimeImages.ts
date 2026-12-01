import { useStaticQuery, graphql } from 'gatsby';
import { AllImages, ImageQueryResponse } from '../types';

const useAnimeImages = (): AllImages => {
  const { allImages }: ImageQueryResponse = useStaticQuery(graphql`
    query {
      allImages: allFile(
        sort: { relativeDirectory: ASC }
        filter: { sourceInstanceName: { eq: "images" } }
      ) {
        edges {
          node {
            name
            base
            id
            relativeDirectory
            publicURL
            childImageSharp {
              gatsbyImageData(
                width: 800
                placeholder: DOMINANT_COLOR
                formats: [AUTO, PNG, AVIF]
              )
              original {
                src
              }
            }
          }
        }
      }
    }
  `);
  return allImages;
};

export { useAnimeImages };
