export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const backendUrl = `https://api.159.112.187.26.nip.io${url.pathname}${url.search}`;
  return fetch(new Request(backendUrl, context.request));
};
