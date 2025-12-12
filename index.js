export default {
	async fetch(req) {
		return fetch('https://[2606:4700:4700::1111]/dns-query' + new URL(req.url).search, {
			method: req.method,
			headers: req.headers,
			body: req.body,
		})
	}
}
