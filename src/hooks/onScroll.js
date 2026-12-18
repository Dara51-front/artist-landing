export const onScrollToContacts = () => {
  const elementToScroll = document.querySelector(`#contacts`);
  return elementToScroll.scrollIntoView({
    behavior: "smooth",
    block: "start",
    inline: "start",
  });
};
