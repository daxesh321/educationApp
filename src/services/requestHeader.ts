export enum ACCEPT_SERVICE {
	APPLICATION_JSON = "application/json",
	MULTIPART_DATA = "multipart/form-data",
	IMAGE = "image/jpeg",
	WEB_CONTENT_JSON = "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
	VIDEO = "video/mp4"
}

const applicationForWebView = () => ({
	accept: ACCEPT_SERVICE.WEB_CONTENT_JSON,
	"content-type": ACCEPT_SERVICE.APPLICATION_JSON
});

const applicationJson = (authToken: string) => ({
	accept: ACCEPT_SERVICE.APPLICATION_JSON,
	authorization: authToken,
	"content-type": ACCEPT_SERVICE.APPLICATION_JSON
});

const applicationJsonWithHeader = (authToken: string, headers?: {}) => ({
	accept: ACCEPT_SERVICE.APPLICATION_JSON,
	authorization: `Bearer ${authToken}`,
	"content-type": ACCEPT_SERVICE.APPLICATION_JSON,
	...headers
});

const applicationJsonWithoutToken = () => ({
	accept: ACCEPT_SERVICE.APPLICATION_JSON,
	"content-type": ACCEPT_SERVICE.APPLICATION_JSON
});

const multiPartData = () => ({
	Accept: ACCEPT_SERVICE.APPLICATION_JSON,
	"Content-type": ACCEPT_SERVICE.MULTIPART_DATA
});

const videoData =  () => ({
	Accept: ACCEPT_SERVICE.VIDEO
});

const imageData = (authToken: string) => ({
	accept: ACCEPT_SERVICE.IMAGE,
	authorization: authToken
});

export const requestHeader = {
	applicationForWebView,
	applicationJson,
	applicationJsonWithHeader,
	applicationJsonWithoutToken,
	imageData,
	multiPartData,
	videoData
};
