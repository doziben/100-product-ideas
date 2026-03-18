import { createGateway } from 'ai';
import { AI_GATEWAY_API_KEY } from '$env/static/private';

const gateway = createGateway({
	apiKey: AI_GATEWAY_API_KEY
});

export default gateway;
