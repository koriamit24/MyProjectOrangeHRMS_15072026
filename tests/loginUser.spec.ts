
import { test } from '../fixtures/Comman-fixture'




test('Valid Login test', async ({ page, loginPage,commonUtils }) => 
    {
    // console.log(process.env.base_URl)
    // console.log(process.env.username)
    // console.log(process.env.password)
    await loginPage.gotoOrangeHrms();
    await loginPage.logintoOrangeHrms('Admin', 'admin123')

    const CommonUtilsobj =new CommonUtils()
    CommonUtilsobj.encryptData('admin123')
})