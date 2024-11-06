import { Flex } from "@ledgerhq/native-ui";
import React, { useEffect } from "react";
import { TouchableOpacity } from "react-native";
import { ContentCardBuilder } from "~/contentCards/cards/utils";
import { Close, Container, Media, Price, Subtitle, Tag, Title, Button } from "./elements";
import { Size } from "./types";
import { WidthFactor } from "~/contentCards/layouts/types";

type Props = {
  title: string;
  description: string;
  image: string;
  price: string;
  size: Size;
  tag?: string;
  cta?: string;
  filledImage?: boolean;
  widthFactor: WidthFactor;
  descriptionTextAlign?: CanvasTextAlign;
  titleTextAlign?: CanvasTextAlign;
  mediaType?: "video" | "image" | "gif";
};

const VerticalCard = ContentCardBuilder<Props>(
  ({
    title,
    titleTextAlign = "left",
    description,
    descriptionTextAlign = "left",
    price,
    image,
    tag,
    size,
    metadata,
    cta,
    filledImage,
    widthFactor,
    mediaType = "video",
  }) => {
    useEffect(() => metadata.actions?.onView?.());
    const hasCta = cta && size === "L";
    const hasPrice = !hasCta && price;
    const isMediaOnly = !title && !description && !price && !cta;

    return (
      <TouchableOpacity onPress={metadata.actions?.onClick}>
        {tag && <Tag size={size} label={tag} />}
        {metadata.actions?.onDismiss && <Close onPress={metadata.actions?.onDismiss} />}
        <Container size={size} widthFactor={widthFactor} isMediaOnly={isMediaOnly}>
          {image && (
            <Media
              uri={image}
              mediaType={mediaType}
              size={size}
              filledImage={filledImage}
              isMediaOnly={isMediaOnly}
            />
          )}
          {!isMediaOnly ? (
            <Flex px={6} pt={4}>
              {title && <Title size={size} label={title} textAlign={titleTextAlign} />}
              {description && (
                <Subtitle size={size} label={description} textAlign={descriptionTextAlign} />
              )}
              {hasPrice && <Price size={size} label={price} />}
              {hasCta && <Button size={size} label={cta} action={metadata.actions?.onClick} />}
            </Flex>
          ) : null}
        </Container>
      </TouchableOpacity>
    );
  },
);

export default VerticalCard;
