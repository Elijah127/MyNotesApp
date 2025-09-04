import { Ratelimit } from "@upstash/ratelimit";;
import { Redis } from '@upstash/redis';
const redis = new Redis({
  url: 'https://harmless-marmoset-43408.upstash.io',
  token: 'AamQAAIncDFiOTI4MDdjNzEwZTQ0Njc2YjM0Y2M1YzBhZmVmZmU1M3AxNDM0MDg',
})

const ratelimit = new Ratelimit({
    redis,
    limiter : Ratelimit.slidingWindow(100, "60 s")
})

export default ratelimit