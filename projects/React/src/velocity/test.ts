import Environment from "../Environment";
import { CurrentEnvironment } from "../GlobalConfig";
import fetcher from "../fetcher";
const environment = CurrentEnvironment;
const BaseUrl = "http://credentialagent.knowkee.com/generateDidJwk" ;
const generateDidJwk = async (generateDidJwkDescriptor: Dictionary<any>): Promise<Dictionary<any>> => {
    const config = {
        url: BaseUrl,
        method: 'POST',
        data: generateDidJwkDescriptor,
    };
    return await fetcher(config);
}
interface Dictionary<T> {
    [key: string]: T;
}
let didJwk: Dictionary<any>;
export const initialization = async () => {
  console.log("Initialization function called");
    if (!didJwk) {
        didJwk = await generateDidJwk({
            signatureAlgorithm: "P-256",
            remoteCryptoServicesToken: null
        });
    }
    console.log('didJwk: ', didJwk); // Should be managed by the consumer
};

// @ts-ignore
export default initialization;