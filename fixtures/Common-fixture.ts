import { test as baseTest } from './pom-fixture';
import CommonUtil from '../utils/CommonUtil'

type CommonFixtureType = {
    commonUtils: CommonUtil
}
export const test = baseTest.extend<CommonFixtureType>({
    commonUtils: async ({ }, use) => {
        await use(new CommonUtil())
    }
})